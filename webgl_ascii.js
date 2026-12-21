// ============================================================
//  GPU ASCII Renderer — WebGL, instanced, atlas-based
//  Каждый символ — свободный quad со своей позицией и размером.
//  Никаких стен: параллакс двигает знаки куда угодно, как fillText.
// ============================================================
window.AsciiGL = (function () {
  'use strict';

  let gl = null;
  let canvas = null;
  let ready = false;
  let instanced = false;   // удалось ли получить instanced-путь
  let extInst = null;      // ANGLE_instanced_arrays (для WebGL1)

  // Textures
  let atlasTex = null;
  let videoTex = null;
  let cellTex = null;
  let specTex = null;

  // Programs
  let progDown = null;
  let progAscii = null;

  // Buffers
  let quadBuf = null;       // вершины quad (local координаты)
  let cellBuf = null;       // instanced: индексы ячеек

  // Размеры
  let W = 0, H = 0;
  let cols = 0, rows = 0;
  let rampLen = 0;
  let scaleBuckets = 8;
  let cellW = 0, cellH = 0;
  let atlasCellW = 0, atlasCellH = 0;
  let atlasW = 0, atlasH = 0;
  let cellCount = 0;

  // --------------------------------------------------------
  //  Шейдеры
  // --------------------------------------------------------

  const VS_QUAD = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FS_DOWN = `
    precision mediump float;
    varying vec2 v_uv;
    uniform sampler2D u_video;
    void main() {
      gl_FragColor = texture2D(u_video, v_uv);
    }
  `;

  // Instanced: каждый instance = ячейка сетки.
  // Вершина quad берёт local-координату, шейдер превращает её
  // в позицию символа на экране (со смещениями и масштабом).
  const VS_ASCII = `
    attribute vec2 a_local;
    attribute vec2 a_cell;

    uniform sampler2D u_cells;
    uniform vec2 u_screen;
    uniform vec2 u_grid;
    uniform vec2 u_cellSize;
    uniform vec2 u_offset;
    uniform float u_rampLen;
    uniform float u_scaleBuckets;
    uniform float u_invert;
    uniform float u_persp;
    uniform float u_parallax;
    uniform float u_layers;
    uniform vec2 u_mouse;
    uniform float u_waveAmp;
    uniform float u_waveTime;
    uniform float u_waveFreq;
    uniform float u_cursorRadius;
    uniform float u_cursorLift;
    uniform float u_cursorSmooth;
    uniform float u_contrast;
    uniform float u_brightness;
    uniform float u_saturation;
    uniform float u_whiteLift;
    uniform float u_audioBoost;
    uniform float u_specAmp;
    uniform float u_specOn;
    uniform sampler2D u_spec;
    uniform float u_breathe;
    uniform vec2 u_mirror;
    uniform float u_crtCurve;
    uniform float u_crtZoom;

    varying vec2 v_atlasUV;
    varying vec3 v_color;
    varying float v_alpha;
    varying vec2 v_dbg;
    varying float v_scale;
    varying vec2 v_size;

    vec3 processColor(vec3 c) {
      vec3 r = clamp((c * 255.0 - 128.0) * u_contrast + 128.0 + u_brightness, 0.0, 255.0) / 255.0;
      float gr = dot(r, vec3(0.299, 0.587, 0.114));
      r = clamp(vec3(gr) + (r - vec3(gr)) * u_saturation, 0.0, 1.0);
      float lum = (r.r + r.g + r.b) / 3.0;
      float lift = pow(max(0.0, (lum - 80.0/255.0) / (175.0/255.0)), 1.5) * u_whiteLift * 2.0;
      r = min(vec3(1.0), r + lift * (1.0 - r) * 0.6);
      return r;
    }

    void main() {
      // Сетка как в JS: ячейка cellW × cellH, центрирована на экране
      vec2 cellSizeFull = u_cellSize;

      // Цвет ячейки
      vec4 raw = texture2D(u_cells, (a_cell + 0.5) / u_grid);
      vec3 color = processColor(raw.rgb);

      // Инверсия: меняем ЯРКОСТЬ, сохраняя оттенок (как в тёмной/светлой теме)
      if (u_invert > 0.5) {
        float lum = dot(color, vec3(0.299, 0.587, 0.114));
        vec3 chroma = color - vec3(lum);
        color = clamp(vec3(1.0 - lum) + chroma, 0.0, 1.0);
      }
      float gray = dot(color, vec3(0.299, 0.587, 0.114));

      // Символ по яркости (как в JS: idx всегда >= 1)
      float idxF = pow(gray, 0.6) * (u_rampLen - 1.0);
      float charIdx = clamp(floor(idxF + 0.5), 1.0, u_rampLen - 1.0);

      // Параллакс — как в JS: символы следуют за мышью.
      // Mirror не должен инвертировать направление — компенсируем знаком.
      float layer = u_layers <= 1.0 ? 0.0 : min(u_layers - 1.0, floor(gray * u_layers));
      float speed = u_layers <= 1.0 ? 0.6 : 0.2 + (layer / (u_layers - 1.0)) * 0.8;
      vec2 par = (u_mouse - 0.5) * u_parallax * speed * u_mirror;
      par.y *= 0.5;

      // Волна
      vec2 wave = vec2(0.0);
      if (u_waveAmp > 0.0) {
        float wt = u_waveTime * u_waveFreq;
        wave.x = u_waveAmp * cellSizeFull.x * 2.0 * sin(wt + a_cell.y * 0.1);
        wave.y = u_waveAmp * cellSizeFull.y * 2.0 * cos(wt * 0.7 + a_cell.x * 0.1);
      }

      // Подъём под курсором
      float lift = 0.0;
      vec2 liftOff = vec2(0.0);
      if (u_cursorLift > 0.0 && u_cursorRadius > 0.0) {
        vec2 mousePx = u_mouse * u_screen;
        vec2 cc = u_offset + (a_cell + 0.5) * cellSizeFull;
        float dist = distance(cc, mousePx);
        float radiusPx = u_cursorRadius * ((cellSizeFull.x + cellSizeFull.y) * 0.5);
        if (dist < radiusPx) {
          float t = min(1.0, dist / radiusPx);
          float s = u_cursorSmooth;
          float falloff = s <= 0.01 ? 1.0 : 0.5 + 0.5 * cos(3.14159265 * pow(t, s));
          lift = u_cursorLift * falloff;
          liftOff.y = -lift * u_cursorRadius * cellSizeFull.y * 0.12 * u_mirror.y;
        }
      }

      // Спектр: размер символов от частот (как в JS)
      float specBoost = 0.0;
      if (u_specOn > 0.5) {
        float si = clamp(floor(a_cell.y / u_grid.y * 128.0), 0.0, 127.0);
        specBoost = texture2D(u_spec, vec2((si + 0.5) / 128.0, 0.5)).r * u_specAmp;
      }

      // Масштаб: перспектива + подъём + звук + спектр
      float boost = (u_persp > 0.0 ? u_persp * gray * 0.4 : 0.0)
                  + lift * 0.6
                  + u_audioBoost
                  + specBoost;
      float sb = floor(clamp(boost * 8.0 / 0.8, 0.0, u_scaleBuckets - 1.0));
      float symScale = 1.0 + (sb / max(1.0, u_scaleBuckets - 1.0)) * 0.8;

      // Позиция: ячейка cellW × cellH, центрирована (как в JS)
      vec2 cellCenter = u_offset + (a_cell + 0.5) * cellSizeFull;
      vec2 center = cellCenter + par + wave + liftOff;

      // Дыхание масштаба — в шейдере, чтобы canvas не масштабировался как растр
      if (u_breathe > 1.001 || u_breathe < 0.999) {
        vec2 sc = u_screen * 0.5;
        center = (center - sc) * u_breathe + sc;
      }

      // Размер символа: метрика шрифта, без растяжения
      vec2 symSize = cellSizeFull * symScale;

      vec2 pos = center + (a_local - 0.5) * symSize;
      vec2 clip = (pos / u_screen) * 2.0 - 1.0;
      // CRT: выпуклость (k>0) увеличивает центр и уменьшает края; k<0 — вогнутость.
      // u_crtZoom — ручное увеличение (100 = ×3) + лёгкая авто-компенсация при кривизне.
      float r2 = dot(clip, clip);
      float k = u_crtCurve;
      clip *= (1.0 - k * r2 * 0.35);
      clip *= 1.0 + u_crtZoom * 2.0 + abs(k) * 0.3;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);

      v_atlasUV = vec2(
        (charIdx + a_local.x) / u_rampLen,
        (sb + a_local.y) / u_scaleBuckets
      );
      v_color = color;
      v_alpha = 1.0;
      v_dbg = a_local;
      v_scale = symScale;
      v_size = symSize;
    }
  `;

  const FS_ASCII = `
    precision mediump float;
    varying vec2 v_atlasUV;
    varying vec3 v_color;
    varying float v_alpha;
    varying vec2 v_dbg;
    varying float v_scale;
    varying vec2 v_size;
    uniform sampler2D u_atlas;
    void main() {
      float alpha = texture2D(u_atlas, v_atlasUV).a;
      if (alpha < 0.003) discard;
      float bright = 0.6 + dot(v_color, vec3(0.299, 0.587, 0.114)) * 0.5;
      gl_FragColor = vec4(v_color * bright, alpha);
    }
  `;

  // --------------------------------------------------------
  //  Утилиты WebGL
  // --------------------------------------------------------
  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('shader error:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  function link(vsSrc, fsSrc) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error('link error:', gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  // --------------------------------------------------------
  //  Инициализация
  // --------------------------------------------------------
  function init(targetCanvas) {
    canvas = targetCanvas;
    gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      preserveDrawingBuffer: true
    }) || canvas.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false });

    if (!gl) { ready = false; return false; }

    // Instanced rendering (WebGL1: ANGLE-расширение, WebGL2: из коробки)
    extInst = gl.getExtension('ANGLE_instanced_arrays');
    if (!extInst && typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
      // WebGL2 умеет instanced без расширения
      extInst = {
        drawArraysInstancedANGLE: function(m, f, c, n) { gl.drawArraysInstanced(m, f, c, n); },
        vertexAttribDivisorANGLE: function(i, d) { gl.vertexAttribDivisor(i, d); }
      };
    }
    instanced = !!extInst;

    progDown = link(VS_QUAD, FS_DOWN);
    progAscii = link(VS_ASCII, FS_ASCII);
    if (!progDown || !progAscii) { ready = false; return false; }

    // Quad: 2 треугольника, local координаты 0..1
    quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,  1, -1,  -1, 1,
      -1,  1,  1, -1,   1, 1
    ]), gl.STATIC_DRAW);

    atlasTex = gl.createTexture();
    videoTex = gl.createTexture();
    cellTex = gl.createTexture();
    specTex = gl.createTexture();
    // Текстура спектра: 128 значений яркости
    gl.bindTexture(gl.TEXTURE_2D, specTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 128, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array(128));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    ready = true;
    return true;
  }

  // --------------------------------------------------------
  //  Атлас символов (fillText -> texture)
  // --------------------------------------------------------
  function buildAtlas(ramp, baseCellW, baseCellH, buckets) {
    if (!gl) return false;
    rampLen = ramp.length;
    scaleBuckets = buckets;
    cellW = baseCellW;
    cellH = baseCellH;

    // Атлас в ×2 разрешении: символ уменьшается при выводе, края остаются
    // резкими при любом масштабе до 2.0. Это убирает размытие и «мыло».
    const SS = 2;
    atlasCellW = baseCellW * SS;
    atlasCellH = baseCellH * SS;
    atlasW = rampLen * atlasCellW;
    atlasH = buckets * atlasCellH;

    const c = document.createElement('canvas');
    c.width = atlasW; c.height = atlasH;
    const x = c.getContext('2d');
    x.clearRect(0, 0, atlasW, atlasH);
    x.fillStyle = '#fff';
    x.textBaseline = 'middle';
    x.textAlign = 'center';
    const fontSizePx = (baseCellH / 1.15) * SS;
    x.font = `bold ${fontSizePx.toFixed(1)}px Consolas,monospace`;
    for (let sb = 0; sb < buckets; sb++) {
      for (let i = 1; i < rampLen; i++) {
        x.fillText(ramp[i], i * atlasCellW + atlasCellW / 2, sb * atlasCellH + atlasCellH / 2);
      }
    }

    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    // LINEAR: при уменьшении даёт сглаживание, при 1:1 — чёткость
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    return true;
  }

  // --------------------------------------------------------
  //  Размеры
  // --------------------------------------------------------
  function resize(w, h, c, r) {
    if (!gl) return;
    W = w; H = h; cols = c; rows = r;
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);

    gl.bindTexture(gl.TEXTURE_2D, cellTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // Instanced-буфер: по одной записи на ячейку
    cellCount = cols * rows;
    // Без instanced-режима: кладём данные ячейки прямо в вершины.
    // Quad из 6 вершин на ячейку, каждая вершина = [localX, localY, cellX, cellY].
    {
      const corners = [0,0, 1,0, 0,1, 0,1, 1,0, 1,1];
      const data = new Float32Array(cellCount * 6 * 4);
      let p = 0;
      for (let ry = 0; ry < rows; ry++) {
        for (let rx = 0; rx < cols; rx++) {
          for (let k = 0; k < 6; k++) {
            data[p++] = corners[k * 2];
            data[p++] = corners[k * 2 + 1];
            data[p++] = rx;
            data[p++] = ry;
          }
        }
      }
      if (!cellBuf) cellBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, cellBuf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    }
  }

  // --------------------------------------------------------
  //  Загрузка кадра видео в текстуру
  // --------------------------------------------------------
  function uploadVideo(source) {
    if (!gl) return;
    gl.bindTexture(gl.TEXTURE_2D, videoTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    } catch (e) { return; }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  // --------------------------------------------------------
  //  Кадр
  // --------------------------------------------------------
  function renderFrame(S, mouse, frameCount) {
    if (!gl || !ready) return false;

    // 1) downsample: видео -> cellTex
    gl.useProgram(progDown);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    const aPos = gl.getAttribLocation(progDown, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, videoTex);
    gl.uniform1i(gl.getUniformLocation(progDown, 'u_video'), 0);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cellTex, 0);
    gl.viewport(0, 0, cols, rows);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);

    // 2) ASCII
    gl.viewport(0, 0, W, H);
    // Прозрачный фон: drawImage(glCanvas) не должен затирать motion blur
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    if (cellBuf) {
      gl.useProgram(progAscii);

      // Один буфер: [localX, localY, cellX, cellY] на вершину
      gl.bindBuffer(gl.ARRAY_BUFFER, cellBuf);
      const aLocal = gl.getAttribLocation(progAscii, 'a_local');
      gl.enableVertexAttribArray(aLocal);
      gl.vertexAttribPointer(aLocal, 2, gl.FLOAT, false, 16, 0);

      const aCell = gl.getAttribLocation(progAscii, 'a_cell');
      gl.enableVertexAttribArray(aCell);
      gl.vertexAttribPointer(aCell, 2, gl.FLOAT, false, 16, 8);

      // Текстуры
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, cellTex);
      gl.uniform1i(gl.getUniformLocation(progAscii, 'u_cells'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.uniform1i(gl.getUniformLocation(progAscii, 'u_atlas'), 1);

      // Uniforms
      const u = function(n) { return gl.getUniformLocation(progAscii, n); };
      gl.uniform2f(u('u_screen'), W, H);
      gl.uniform2f(u('u_grid'), cols, rows);
      gl.uniform2f(u('u_cellSize'), cellW, cellH);
      const gridW = cols * cellW, gridH = rows * cellH;
      gl.uniform2f(u('u_offset'), (W - gridW) / 2, (H - gridH) / 2);
      gl.uniform1f(u('u_rampLen'), rampLen);
      gl.uniform1f(u('u_scaleBuckets'), scaleBuckets);
      gl.uniform1f(u('u_invert'), S.invert ? 1 : 0);
      gl.uniform1f(u('u_persp'), S.persp / 100);
      gl.uniform1f(u('u_parallax'), S.parallax);
      gl.uniform1f(u('u_layers'), Math.max(1, S.layers));
      gl.uniform2f(u('u_mouse'), mouse.x, mouse.y);
      gl.uniform1f(u('u_waveAmp'), S.waveAmp / 100);
      gl.uniform1f(u('u_waveTime'), frameCount * 0.03);
      gl.uniform1f(u('u_waveFreq'), S.waveFreq / 50);
      gl.uniform1f(u('u_cursorRadius'), S.cursorRadius);
      gl.uniform1f(u('u_cursorLift'), S.cursorLift / 100);
      gl.uniform1f(u('u_cursorSmooth'), S.cursorSmooth / 100);
      gl.uniform1f(u('u_contrast'), S.contrast / 100);
      gl.uniform1f(u('u_brightness'), S.brightness);
      gl.uniform1f(u('u_saturation'), S.saturation / 100);
      gl.uniform1f(u('u_whiteLift'), S.whiteLift / 100);
      // Звук, спектр, дыхание
      const ex = S._extra || {};
      gl.uniform1f(u('u_audioBoost'), ex.audioBoost || 0);
      gl.uniform1f(u('u_specAmp'), ex.specAmp || 0);
      gl.uniform1f(u('u_specOn'), ex.specOn || 0);
      gl.uniform1f(u('u_breathe'), ex.breathe || 1.0);
      gl.uniform2f(u('u_mirror'), S.mirrorH ? -1 : 1, S.mirrorV ? -1 : 1);
      gl.uniform1f(u('u_crtCurve'), (S.crtCurve || 0) / 100 * 0.5);
      gl.uniform1f(u('u_crtZoom'), (S.crtZoom || 0) / 100);
      // Текстура спектра (128 значений)
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, specTex);
      gl.uniform1i(u('u_spec'), 2);
      if (ex.specData) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 128, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, ex.specData);
      }

      gl.drawArrays(gl.TRIANGLES, 0, cellCount * 6);
    }
    return true;
  }

  return {
    init,
    buildAtlas,
    resize,
    uploadVideo,
    renderFrame,
    get ready() { return ready; },
    get instanced() { return instanced; }
  };
})();
