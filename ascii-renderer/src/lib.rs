// ASCII Art Renderer — Rust/WASM core
// Replaces JS pixel loop with native-speed rendering.
// Visual output must match the JS fallback pixel-for-pixel.

const LUT_BITS: u32 = 5;
const LUT_N: usize = 1 << LUT_BITS; // 32
const LUT_SIZE: usize = LUT_N * LUT_N * LUT_N * 4;
static mut LUT: Vec<u8> = Vec::new();

// Character masks: flat alpha arrays, uploaded in JS order:
// for sb in 0..SCALE_BUCKETS { for i in 1..ramp_len { mask } }
// so mask index = sb * (ramp_len - 1) + (i - 1)
static mut MASK_DATA: Vec<u8> = Vec::new();
static mut MASK_DIMS: Vec<(u32, u32)> = Vec::new();
static mut MASK_OFFSETS: Vec<usize> = Vec::new();

// Settings cache
static mut SETTINGS: [f32; 64] = [0.0; 64];

// Audio spectrum (128 bins, raw 0..255 values from the analyser)
static mut AUDIO_SPEC: [f32; 128] = [0.0; 128];

// Settings indices
const S_FONT_SIZE: usize = 0;
const S_COLS: usize = 1;
const S_ROWS: usize = 2;
const S_WIDTH: usize = 3;
const S_HEIGHT: usize = 4;
const S_PARALLAX: usize = 5;
const S_LAYERS: usize = 6;
const S_PERSP: usize = 7;
const S_INVERT: usize = 8;
const S_CURSOR_X: usize = 9;
const S_CURSOR_Y: usize = 10;
const S_CURSOR_RADIUS: usize = 11;
const S_CURSOR_LIFT: usize = 12;
const S_CURSOR_SMOOTH: usize = 13;
const S_WAVE_AMP: usize = 14;
const S_WAVE_TIME: usize = 15;
const S_WAVE_FREQ: usize = 16;
const S_MIRROR_X: usize = 17;
const S_MIRROR_Y: usize = 18;
const S_AUDIO_BOOST: usize = 19;  // ready-made audioSizeBoost from JS
const S_SPEC_AMP: usize = 20;     // spectrum size multiplier (from S.spectrumSizeSens)
const S_SPEC_ON: usize = 21;      // 0/1 — spectrum size effect enabled
const S_RAMP_LEN: usize = 22;
const S_CELL_W: usize = 23;
const S_CELL_H: usize = 24;
const S_SCALE_BUCKET_COUNT: usize = 25;

/// Allocate memory for JS to write into
#[no_mangle]
pub extern "C" fn alloc(size: usize) -> *mut u8 {
    let mut buf = Vec::<u8>::with_capacity(size);
    let ptr = buf.as_mut_ptr();
    std::mem::forget(buf);
    ptr
}

/// Free previously allocated memory
#[no_mangle]
pub extern "C" fn dealloc(ptr: *mut u8, size: usize) {
    unsafe {
        let _ = Vec::from_raw_parts(ptr, 0, size);
    }
}

/// Set a single float setting
#[no_mangle]
pub extern "C" fn set_f32(idx: usize, val: f32) {
    unsafe { SETTINGS[idx] = val; }
}

/// Set a single u8 setting
#[no_mangle]
pub extern "C" fn set_u8(idx: usize, val: u8) {
    unsafe { SETTINGS[idx] = val as f32; }
}

/// Upload the color LUT from JS (len = LUT_SIZE bytes)
#[no_mangle]
pub extern "C" fn upload_lut(ptr: *const u8, len: usize) {
    unsafe {
        LUT.clear();
        LUT.extend_from_slice(std::slice::from_raw_parts(ptr, len));
    }
}

/// Upload character masks from JS.
/// Format per mask: [width_u32 LE, height_u32 LE, alpha_bytes...]
#[no_mangle]
pub extern "C" fn upload_masks(ptr: *const u8, len: usize) {
    unsafe {
        MASK_DATA.clear();
        MASK_DIMS.clear();
        MASK_OFFSETS.clear();

        let data = std::slice::from_raw_parts(ptr, len);
        let mut pos = 0usize;
        while pos + 8 <= len {
            let w = u32::from_le_bytes([data[pos], data[pos+1], data[pos+2], data[pos+3]]) as usize;
            let h = u32::from_le_bytes([data[pos+4], data[pos+5], data[pos+6], data[pos+7]]) as usize;
            pos += 8;
            if w == 0 || h == 0 { continue; }
            let pixel_count = w * h;
            if pos + pixel_count > len { break; }

            MASK_OFFSETS.push(MASK_DATA.len());
            MASK_DIMS.push((w as u32, h as u32));
            MASK_DATA.extend_from_slice(&data[pos..pos + pixel_count]);
            pos += pixel_count;
        }
    }
}

/// Upload the audio spectrum (len f32 values, up to 128)
#[no_mangle]
pub extern "C" fn upload_audio(ptr: *const u8, len: usize) {
    unsafe {
        let n = (len / 4).min(128);
        let src = std::slice::from_raw_parts(ptr as *const f32, n);
        AUDIO_SPEC[..n].copy_from_slice(src);
        for v in AUDIO_SPEC[n..].iter_mut() { *v = 0.0; }
    }
}

/// Main render function: processes video pixels into ASCII art.
/// src: cols*rows*4 RGBA cells; out: width*height*4 RGBA frame.
/// Returns the number of characters drawn.
#[no_mangle]
pub extern "C" fn render_frame(src_ptr: *const u8, out_ptr: *mut u8) -> u32 {
    unsafe {
        let cols = SETTINGS[S_COLS] as usize;
        let rows = SETTINGS[S_ROWS] as usize;
        let width = SETTINGS[S_WIDTH] as usize;
        let height = SETTINGS[S_HEIGHT] as usize;
        let cell_w = SETTINGS[S_CELL_W];
        let cell_h = SETTINGS[S_CELL_H];
        let parallax = SETTINGS[S_PARALLAX];
        let layers = SETTINGS[S_LAYERS].max(1.0) as usize;
        let persp = SETTINGS[S_PERSP] / 100.0;
        let invert = SETTINGS[S_INVERT] > 0.5;
        let cursor_x = SETTINGS[S_CURSOR_X];
        let cursor_y = SETTINGS[S_CURSOR_Y];
        let cursor_radius = SETTINGS[S_CURSOR_RADIUS];
        let cursor_lift = SETTINGS[S_CURSOR_LIFT] / 100.0;
        let cursor_smooth = SETTINGS[S_CURSOR_SMOOTH] / 100.0;
        let wave_amp = SETTINGS[S_WAVE_AMP] / 100.0;
        let wave_time = SETTINGS[S_WAVE_TIME];
        let wave_freq = SETTINGS[S_WAVE_FREQ] / 50.0;
        let audio_boost = SETTINGS[S_AUDIO_BOOST];
        let spec_amp = SETTINGS[S_SPEC_AMP];
        let spec_on = SETTINGS[S_SPEC_ON] > 0.5;
        let ramp_len = SETTINGS[S_RAMP_LEN] as usize;
        let scale_buckets = SETTINGS[S_SCALE_BUCKET_COUNT].max(1.0) as usize;

        if cols == 0 || rows == 0 || width == 0 || height == 0 || ramp_len < 2 {
            return 0;
        }

        // Clear output: opaque black background. Filling as u32 words
        // (0xFF000000 = R=0,G=0,B=0,A=255 little-endian) is a single tight loop.
        {
            let out_clear = std::slice::from_raw_parts_mut(out_ptr as *mut u32, width * height);
            for px in out_clear.iter_mut() {
                *px = 0xFF00_0000;
            }
        }

        let src = std::slice::from_raw_parts(src_ptr, cols * rows * 4);
        let out = std::slice::from_raw_parts_mut(out_ptr, width * height * 4);
        let lut = &LUT;

        // Grid centering — same as JS
        let gw = cols as f32 * cell_w;
        let gh = rows as f32 * cell_h;
        let cx = (width as f32 - gw) / 2.0;
        let cy = (height as f32 - gh) / 2.0;

        // Mouse position in grid coords — same as JS: (mx * W - cx) / cellW
        let mouse_grid_x = (cursor_x * width as f32 - cx) / cell_w;
        let mouse_grid_y = (cursor_y * height as f32 - cy) / cell_h;

        let do_lift = cursor_lift > 0.001 && cursor_radius > 0.0;
        let do_wave = wave_amp > 0.001;
        let mx_norm = cursor_x;
        let my_norm = cursor_y;

        let mut char_count = 0u32;

        for ry in 0..rows {
            // Spectrum size boost for this row (same index mapping as JS)
            let spec_boost = if spec_on {
                let si = ((ry as f32 / rows as f32 * 128.0) as usize).min(127);
                AUDIO_SPEC[si] * spec_amp
            } else {
                0.0
            };

            for rx in 0..cols {
                let si = (ry * cols + rx) * 4;

                // LUT color lookup
                let li = (((src[si] as usize >> (8 - LUT_BITS)) * LUT_N * LUT_N
                    + (src[si+1] as usize >> (8 - LUT_BITS)) * LUT_N
                    + (src[si+2] as usize >> (8 - LUT_BITS))) << 2) as usize;

                if li + 3 >= lut.len() { continue; }
                let r = lut[li];
                let g = lut[li+1];
                let b = lut[li+2];
                let mut gray = lut[li+3] as f32 / 255.0;
                if invert { gray = 1.0 - gray; }

                // Character index from brightness — same as JS
                let idx_f = gray.powf(0.6) * (ramp_len - 1) as f32;
                let idx = idx_f.round().clamp(1.0, (ramp_len - 1) as f32) as usize;

                // Depth and parallax layers — same as JS (no mirror here:
                // mirroring is a CSS transform applied to the whole canvas)
                let depth = gray;
                let layer = if layers <= 1 { 0 } else { ((depth * layers as f32) as usize).min(layers - 1) };
                let speed = if layers <= 1 { 0.6 } else { 0.2 + (layer as f32 / (layers - 1) as f32) * 0.8 };

                let ox = (mx_norm - 0.5) * parallax * speed;
                let oy = (my_norm - 0.5) * parallax * speed * 0.5;

                // Wave displacement — same as JS
                let (w_x, w_y) = if do_wave {
                    let wt = wave_time * wave_freq;
                    (
                        wave_amp * cell_w * 2.0 * (wt + ry as f32 * 0.1).sin(),
                        wave_amp * cell_h * 2.0 * (wt * 0.7 + rx as f32 * 0.1).cos(),
                    )
                } else { (0.0, 0.0) };

                // Cursor lift — distance in pixels, same as JS
                let (lift, lift_y) = if do_lift {
                    let dgx = (rx as f32 - mouse_grid_x) * cell_w;
                    let dgy = (ry as f32 - mouse_grid_y) * cell_h;
                    let dist = (dgx * dgx + dgy * dgy).sqrt();
                    let radius_px = cursor_radius * ((cell_w + cell_h) * 0.5);
                    if dist < radius_px {
                        let t = (dist / radius_px).min(1.0);
                        let falloff = if cursor_smooth <= 0.01 {
                            1.0
                        } else {
                            0.5 + 0.5 * (std::f32::consts::PI * t.powf(cursor_smooth)).cos()
                        };
                        let l = cursor_lift * falloff;
                        (l, -l * cursor_radius * cell_h * 0.12)
                    } else { (0.0, 0.0) }
                } else { (0.0, 0.0) };

                // Total scale boost — same terms as JS
                let total_boost = if persp > 0.0 { persp * depth * 0.4 } else { 0.0 }
                    + lift * 0.6
                    + audio_boost
                    + spec_boost;
                let scale_bucket = ((total_boost * 8.0 / 0.8) as usize).min(scale_buckets - 1);

                // Final position — same as JS
                let px = (cx + rx as f32 * cell_w + ox + w_x) as i32;
                let py = (cy + ry as f32 * cell_h + oy + lift_y + w_y) as i32;

                // Brightness and color — same as JS
                let bright = 0.6 + gray * 0.5;
                let cr = ((r as f32 * bright).min(255.0)) as u8;
                let cg = ((g as f32 * bright).min(255.0)) as u8;
                let cb = ((b as f32 * bright).min(255.0)) as u8;

                // Mask lookup — must match the JS upload order:
                // sb * (ramp_len - 1) + (idx - 1)
                let mask_idx = scale_bucket * (ramp_len - 1) + (idx - 1);
                if mask_idx >= MASK_DIMS.len() { continue; }
                let (mw, mh) = MASK_DIMS[mask_idx];
                let mask_off = MASK_OFFSETS[mask_idx];
                let mask = &MASK_DATA[mask_off..mask_off + (mw * mh) as usize];

                // Write mask pixels with alpha blending (same look as canvas
                // fillText: the glyph edge melts into the background instead of
                // overwriting it, which caused the bright rim / stair-stepping).
                for my in 0..mh as i32 {
                    let oy2 = py + my;
                    if oy2 < 0 || oy2 >= height as i32 { continue; }
                    let row_off = oy2 as usize * width * 4;
                    let mask_row = my as usize * mw as usize;
                    for mx in 0..mw as i32 {
                        let a = mask[mask_row + mx as usize];
                        if a == 0 { continue; }
                        let ox2 = px + mx;
                        if ox2 < 0 || ox2 >= width as i32 { continue; }
                        let oi = row_off + ox2 as usize * 4;
                        if a == 255 {
                            out[oi] = cr;
                            out[oi+1] = cg;
                            out[oi+2] = cb;
                            out[oi+3] = 255;
                        } else {
                            // source-over blend, fast integer path: /256 via >>8
                            let a32 = a as u32;
                            let ia = 256 - a32;
                            out[oi]   = (((cr as u32 * a32 + out[oi]   as u32 * ia) + 128) >> 8) as u8;
                            out[oi+1] = (((cg as u32 * a32 + out[oi+1] as u32 * ia) + 128) >> 8) as u8;
                            out[oi+2] = (((cb as u32 * a32 + out[oi+2] as u32 * ia) + 128) >> 8) as u8;
                            out[oi+3] = 255;
                        }
                    }
                }

                char_count += 1;
            }
        }

        char_count
    }
}
