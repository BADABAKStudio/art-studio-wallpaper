# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · **Français** · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> Créez des fonds d'écran animés uniques en combinant la vidéo choisie avec des graphismes ASCII. Art Studio Wallpaper dispose d'un visualiseur de musique intégré que vous pouvez appliquer à votre vidéo et à votre style ASCII.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** transforme n'importe quelle vidéo en art ASCII animé sur votre bureau. Choisissez une vidéo, ajustez le style, activez la réactivité musicale — et obtenez votre propre art rétro comme fond d'écran.

**Auteurs :** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## Fonctionnalités

- **30 jeux de caractères (RAMPS)** — des points fins aux blocs denses
- **10 styles de particules** — pluie, neige, feu, étincelles et plus
- **Effet VHS** — 4 styles (Classique, Rembobinage, Chroma, Tracking) avec réglages de bruit, barres de tracking et aberration chromatique
- **Optique CRT** — distorsion de courbure comme sur les anciens téléviseurs, avec compensation de recadrage (convexe/concave, zoom manuel)
- **Réactivité musicale** — visualiseur de musique : taille des caractères selon le spectre, lueur selon les basses, tremblement de caméra sur les pics
- **Nombreux réglages** — luminosité, contraste, saturation, inversion, lueur, grain, lignes de balayage, glitch, ondes, parallaxe, curseur et plus
- **Saut d'images** — séparé pour les caractères et la vidéo, pour s'adapter à votre matériel
- **Économie de batterie** et limite de FPS
- **Sauvegarde automatique** — les réglages sont liés à l'instance du fond d'écran et survivent aux redémarrages

## Démonstration

> **Ce n'est qu'une petite partie des fonctionnalités.** Tout montrer d'un coup prendrait du temps : il y a bien plus de réglages et d'effets que ce que contiennent de courts clips. Voici trois moments clés.

**Distorsion optique (convexe et concave) — effet CRT des anciens téléviseurs :**

![crt](demos/demo-crt.gif)

**Particules et réaction au son — réactivité musicale :**

![particles](demos/demo-particles-audio.gif)

**Grain, glitch, vignettage — effets atmosphériques :**

![effects](demos/demo-effects.gif)

## Installation

1. Installez [Lively Wallpaper](https://rocksdanister.github.io/lively/).
2. Téléchargez `Art-Studio-Wallpaper-v1.0.2.zip` depuis les [Releases](../../releases).
3. Dans Lively, cliquez sur **« + »** et déposez l'archive (ou sélectionnez le fichier).
4. Terminé — double-cliquez sur le fond d'écran pour l'appliquer.

## Configuration

Clic droit sur le fond d'écran → **« Personnaliser »** ouvre le panneau de réglages. Sections principales :

| Section | Ce que vous pouvez configurer |
|---|---|
| Vidéo | sélection vidéo, vitesse, miroir, saut d'images |
| Caractères | taille, jeu de caractères, saut d'images de caractères |
| Couleur | luminosité, contraste, saturation, inversion, décalage de teinte |
| Lueur | lueur, flou, lueur des bords, vignettage, grain, lignes de balayage |
| Mouvement | parallaxe, perspective, ondes, respiration, flou de mouvement |
| Son | réaction des basses, spectre, taille des caractères, tremblement de caméra |
| VHS | style, intensité, bruit, barres de tracking, aberration chromatique |
| CRT | courbure (−100…+100), compensation de recadrage (zoom) |
| Particules | style, quantité, vitesse, réaction au son |
| Système | sauvegarde auto, export/import, économie de batterie, limite de FPS |

## Localisation

Le panneau de réglages est traduit en **46 langues**. La langue se change dans les paramètres de Lively (Langue).

## Prérequis

- **Windows 10/11** (les autres systèmes d'exploitation ne sont pas pris en charge)
- Lively Wallpaper 2.x
- Une carte graphique compatible WebGL (pour le rendu GPU ; il existe une solution de secours CPU)

## Retours

Vous avez trouvé un bug ou une idée ? [Ouvrez un issue](../../issues) — décrivez ce qui s'est passé et nous y jetterons un œil. Tout retour aide à améliorer le projet.

## Licence

Consultez le fichier [LICENSE](LICENSE). Copyright © BADABAK Studio.

Lors de la modification du code, ainsi que lors de la présentation du projet sur les réseaux sociaux (TikTok, YouTube, Telegram et autres), **vous devez créditer l'auteur** : BADABAK Studio.

## Crédits

Basé sur le projet open source [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — merci pour le point de départ.
