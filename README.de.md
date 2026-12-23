# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **Deutsch** · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> Erstellen Sie einzigartige animierte Hintergrundbilder, indem Sie ein gewähltes Video mit ASCII-Grafik kombinieren. Art Studio Wallpaper hat einen integrierten Musik-Visualizer, den Sie auf Ihr Video und Ihren ASCII-Stil anwenden können.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** verwandelt jedes Video in animierte ASCII-Kunst auf Ihrem Desktop. Wählen Sie ein Video, passen Sie den Stil an, aktivieren Sie die Musikreaktivität — und erhalten Sie Ihre eigene Retro-Kunst als Hintergrundbild.

**Autoren:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## Funktionen

- **30 Zeichensätze (RAMPS)** — von feinen Punkten bis zu dichten Blöcken
- **10 Partikelstile** — Regen, Schnee, Feuer, Funken und mehr
- **VHS-Effekt** — 4 Stile (Klassisch, Zurückspulen, Chroma, Tracking) mit Rauschen, Tracking-Balken und chromatischer Aberration
- **CRT-Optik** — Verzeichnung wie bei alten Fernsehern, mit Beschnitt-Kompensation (konvex/konkav, manueller Zoom)
- **Musikreaktivität** — Musik-Visualizer: Symbolgröße aus dem Spektrum, Glühen aus dem Bass, Kamera-Shake bei Peaks
- **Zahlreiche Einstellungen** — Helligkeit, Kontrast, Sättigung, Invertierung, Glühen, Körnung, Scanlines, Glitch, Wellen, Parallaxe, Cursor und mehr
- **Frame-Überspringen** — getrennt für Zeichen und Video, passend zu Ihrer Hardware
- **Energiesparen** und FPS-Limit
- **Automatisches Speichern** — Einstellungen sind an die Hintergrundbild-Instanz gebunden und überleben Neustarts

## Demo

> **Dies ist nur ein kleiner Teil der Funktionalität.** Alles auf einmal zu zeigen würde lange dauern. Es gibt weit mehr Einstellungen und Effekte, als in kurze Clips passen. Hier sind drei Schlüsselmomente.

**Optische Krümmungsverzeichnung (konvex und konkav) — CRT-Effekt alter Fernseher:**

![crt](demos/demo-crt.gif)

**Partikel und Klangreaktion — Musikreaktivität:**

![particles](demos/demo-particles-audio.gif)

**Körnung, Glitch, Vignette — atmosphärische Effekte:**

![effects](demos/demo-effects.gif)

## Installation

1. Installieren Sie [Lively Wallpaper](https://rocksdanister.github.io/lively/).
2. Laden Sie `Art-Studio-Wallpaper-v1.0.2.zip` aus den [Releases](../../releases) herunter.
3. Klicken Sie in Lively auf **„+“** und ziehen Sie das Archiv hinein (oder wählen Sie die Datei).
4. Fertig — doppelklicken Sie auf das Hintergrundbild, um es anzuwenden.

## Konfiguration

Rechtsklick auf das Hintergrundbild → **„Anpassen“** öffnet das Einstellungspanel. Hauptbereiche:

| Bereich | Was Sie konfigurieren können |
|---|---|
| Video | Videoauswahl, Geschwindigkeit, Spiegelung, Frame-Überspringen |
| Zeichen | Größe, Zeichensatz, Zeichen-Frame-Überspringen |
| Farbe | Helligkeit, Kontrast, Sättigung, Invertierung, Farbtonverschiebung |
| Glühen | Glühen, Unschärfe, Kanten-Glühen, Vignette, Körnung, Scanlines |
| Bewegung | Parallaxe, Perspektive, Wellen, Atmung, Bewegungsunschärfe |
| Klang | Bassreaktion, Spektrum, Symbolgröße, Kamera-Shake |
| VHS | Stil, Stärke, Rauschen, Tracking-Balken, chromatische Aberration |
| CRT | Krümmung (−100…+100), Beschnitt-Kompensation (Zoom) |
| Partikel | Stil, Anzahl, Geschwindigkeit, Klangreaktion |
| System | Auto-Speichern, Export/Import, Energiesparen, FPS-Limit |

## Lokalisierung

Das Einstellungspanel ist in **46 Sprachen** übersetzt. Die Sprache wechseln Sie über die Lively-Einstellungen (Sprache).

## Systemanforderungen

- **Windows 10/11** (andere Betriebssysteme werden nicht unterstützt)
- Lively Wallpaper 2.x
- Eine GPU mit WebGL-Unterstützung (für GPU-Rendering; es gibt einen CPU-Fallback)

## Feedback

Einen Fehler gefunden oder eine Idee? [Öffnen Sie ein Issue](../../issues) — beschreiben Sie, was passiert ist, und wir schauen es uns an. Jedes Feedback hilft, das Projekt besser zu machen.

## Lizenz

Siehe die Datei [LICENSE](LICENSE). Copyright © BADABAK Studio.

Bei Änderungen am Code sowie bei der Präsentation des Projekts in sozialen Netzwerken (TikTok, YouTube, Telegram und andere) **müssen Sie den Autor nennen**: BADABAK Studio.

## Credits

Basiert auf dem Open-Source-Projekt [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — danke für den Ausgangspunkt.
