# Art Studio Wallpaper

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> Create unique live wallpapers by combining any video with ASCII art. Art Studio Wallpaper has a built-in music visualizer you can apply to your video and ASCII style.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** turns any video into animated ASCII art on your desktop. Pick a video, tune the style, turn on music reactivity — and get your own retro art as a wallpaper.

**Authors:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## Features

- **30 character sets (RAMPS)** — from fine dots to dense blocks
- **10 particle styles** — rain, snow, fire, sparks and more
- **VHS effect** — 4 styles (Classic, Rewind, Chroma, Tracking) with noise, tracking bars and chromatic aberration settings
- **CRT optics** — curvature distortion like old TVs, with crop compensation (convex / concave, manual zoom)
- **Audio reactivity** — music visualizer: symbol size from the spectrum, glow from the bass, camera shake on peaks
- **Tons of settings** — brightness, contrast, saturation, inversion, glow, grain, scanlines, glitch, waves, parallax, cursor and more
- **Frame skipping** — separate for symbols and for video, to match your hardware
- **Battery saver** and FPS limit
- **Settings autosave** — settings are tied to the wallpaper instance and survive reboots

## Demo

> **This is only a small part of the functionality.** Showing everything at once would take long: there are far more settings and effects than fit in short clips. Below are three key moments.

**Optical distortion (convex and concave) — CRT effect of old TVs:**

![crt](demos/demo-crt.gif)

**Particles and sound reaction — music reactivity:**

![particles](demos/demo-particles-audio.gif)

**Grain, glitch, vignette — atmospheric effects:**

![effects](demos/demo-effects.gif)

## Installation

1. Install [Lively Wallpaper](https://rocksdanister.github.io/lively/).
2. Download `Art-Studio-Wallpaper-v1.0.2.zip` from [Releases](../../releases).
3. In Lively click **"+"** and drop the archive (or select the file).
4. Done — double-click the wallpaper to apply.

## Configuration

Right-click the wallpaper → **"Customize"** to open the settings panel. Main sections:

| Section | What you can configure |
|---|---|
| Video | video selection, speed, mirror, frame skip |
| Characters | size, character set, character frame skip |
| Color | brightness, contrast, saturation, inversion, hue shift |
| Glow | glow, blur, edge glow, vignette, grain, scanlines |
| Motion | parallax, perspective, waves, breathing, motion blur |
| Audio | bass reaction, spectrum, symbol size, camera shake |
| VHS | style, strength, noise, tracking bars, chromatic aberration |
| CRT | curvature (−100…+100), crop compensation (zoom) |
| Particles | style, count, speed, sound reaction |
| System | autosave, export/import, battery saver, FPS limit |

## Localization

The settings panel is translated into **46 languages**. The language switches via the Lively settings (Language).

## Requirements

- **Windows 10/11** (other OSes are not supported)
- Lively Wallpaper 2.x
- A GPU with WebGL support (for GPU rendering; there is a CPU fallback)

## Feedback

Found a bug or have an idea? [Open an issue](../../issues) — describe what happened and we'll take a look. Any feedback helps make the project better.

## License

See the [LICENSE](LICENSE) file. Copyright © BADABAK Studio.

When modifying the code, as well as when showcasing the project on social networks (TikTok, YouTube, Telegram and others), **you must credit the author**: BADABAK Studio.

## Credits

Based on the open source project [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — thanks for the starting point.
