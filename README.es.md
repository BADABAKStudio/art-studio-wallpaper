# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · **Español** · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> Cree fondos de pantalla animados únicos combinando el vídeo elegido con gráficos ASCII. Art Studio Wallpaper tiene un visualizador de música integrado que puede aplicar a su vídeo y estilo ASCII.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** convierte cualquier vídeo en arte ASCII animado en su escritorio. Elija un vídeo, ajuste el estilo, active la reactividad musical — y obtenga su propio arte retro como fondo de pantalla.

**Autores:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## Características

- **30 conjuntos de caracteres (RAMPS)** — desde puntos finos hasta bloques densos
- **10 estilos de partículas** — lluvia, nieve, fuego, chispas y más
- **Efecto VHS** — 4 estilos (Clásico, Rebobinar, Croma, Tracking) con ajustes de ruido, barras de tracking y aberración cromática
- **Óptica CRT** — distorsión de curvatura como en los televisores antiguos, con compensación de recorte (convexo/cóncavo, zoom manual)
- **Reactividad musical** — visualizador de música: tamaño de símbolo desde el espectro, brillo desde los graves, sacudida de cámara en los picos
- **Muchas opciones** — brillo, contraste, saturación, inversión, resplandor, grano, líneas de barrido, glitch, ondas, paralaje, cursor y más
- **Salto de fotogramas** — separado para símbolos y vídeo, para adaptarse a su hardware
- **Ahorro de batería** y límite de FPS
- **Autoguardado de ajustes** — los ajustes están vinculados a la instancia del fondo y sobreviven a los reinicios

## Demostración

> **Esta es solo una pequeña parte de la funcionalidad.** Mostrar todo a la vez llevaría tiempo: hay muchos más ajustes y efectos de los que caben en clips cortos. A continuación, tres momentos clave.

**Distorsión óptica (convexa y cóncava) — efecto CRT de los televisores antiguos:**

![crt](demos/demo-crt.gif)

**Partículas y reacción al sonido — reactividad musical:**

![particles](demos/demo-particles-audio.gif)

**Grano, glitch, viñeta — efectos atmosféricos:**

![effects](demos/demo-effects.gif)

## Instalación

1. Instale [Lively Wallpaper](https://rocksdanister.github.io/lively/).
2. Descargue `Art-Studio-Wallpaper-v1.0.2.zip` desde [Releases](../../releases).
3. En Lively haga clic en **«+»** y suelte el archivo (o seleccione el archivo).
4. Listo — haga doble clic en el fondo para aplicarlo.

## Configuración

Clic derecho en el fondo → **«Personalizar»** abre el panel de ajustes. Secciones principales:

| Sección | Qué puede configurar |
|---|---|
| Vídeo | selección de vídeo, velocidad, espejo, salto de fotogramas |
| Caracteres | tamaño, conjunto de caracteres, salto de fotogramas de caracteres |
| Color | brillo, contraste, saturación, inversión, desplazamiento de tono |
| Resplandor | resplandor, desenfoque, brillo de bordes, viñeta, grano, líneas de barrido |
| Movimiento | paralaje, perspectiva, ondas, respiración, desenfoque de movimiento |
| Sonido | reacción de graves, espectro, tamaño de símbolo, sacudida de cámara |
| VHS | estilo, intensidad, ruido, barras de tracking, aberración cromática |
| CRT | curvatura (−100…+100), compensación de recorte (zoom) |
| Partículas | estilo, cantidad, velocidad, reacción al sonido |
| Sistema | autoguardado, exportar/importar, ahorro de batería, límite de FPS |

## Localización

El panel de ajustes está traducido a **46 idiomas**. El idioma se cambia desde los ajustes de Lively (Idioma).

## Requisitos

- **Windows 10/11** (no se admiten otros sistemas operativos)
- Lively Wallpaper 2.x
- Una GPU con soporte WebGL (para renderizado GPU; hay una alternativa en CPU)

## Comentarios

¿Encontró un error o tiene una idea? [Abra un issue](../../issues) — describa qué ocurrió y lo revisaremos. Cualquier comentario ayuda a mejorar el proyecto.

## Licencia

Consulte el archivo [LICENSE](LICENSE). Copyright © BADABAK Studio.

Al modificar el código, así como al mostrar el proyecto en redes sociales (TikTok, YouTube, Telegram y otros), **debe acreditar al autor**: BADABAK Studio.

## Créditos

Basado en el proyecto de código abierto [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — gracias por el punto de partida.
