# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> 選んだ動画と ASCII グラフィックを組み合わせて、ユニークなライブ壁紙を作りましょう。Art Studio Wallpaper には、動画や ASCII スタイルに適用できる音楽ビジュアライザーが内蔵されています。

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** は、あらゆる動画をデスクトップ上のアニメーション ASCII アートに変えます。動画を選び、スタイルを調整し、音楽反応をオンにすれば、自分だけのレトロアートが壁紙になります。

**作者:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## 機能

- **30種類の文字セット (RAMPS)** — きめ細かな点から高密度なブロックまで
- **10種類のパーティクルスタイル** — 雨、雪、火、火花など
- **VHS エフェクト** — 4つのスタイル（クラシック、巻き戻し、クロマ、トラッキング）、ノイズやトラッキングバー、色収差を調整可能
- **CRT 光学** — 昔のテレビのような歪み、トリミング補正付き（凸／凹、手動ズーム）
- **音楽反応** — 音楽ビジュアライザー：スペクトルで文字サイズ、ベースでグロー、ピークでカメラシェイク
- **豊富な設定** — 明るさ、コントラスト、彩度、反転、グロー、グレイン、スキャンライン、グリッチ、波、パララックス、カーソルなど
- **フレームスキップ** — 文字と動画で別々に調整でき、ハードウェアに合わせられる
- **バッテリー節約** と FPS 制限
- **設定の自動保存** — 設定は壁紙インスタンスに紐づき、再起動後も保持

## デモ

> **これは機能のほんの一部です。** すべてを一度に見せるのは長い作業になります：短いクリップに収まらないほど多くの設定とエフェクトがあります。以下は3つの重要な場面です。

**光学歪み（凸と凹）— 昔のテレビの CRT エフェクト：**

![crt](demos/demo-crt.gif)

**パーティクルと音の反応 — 音楽反応：**

![particles](demos/demo-particles-audio.gif)

**グレイン、グリッチ、ビネット — 雰囲気エフェクト：**

![effects](demos/demo-effects.gif)

## インストール

1. [Lively Wallpaper](https://rocksdanister.github.io/lively/) をインストールします。
2. [Releases](../../releases) から `Art-Studio-Wallpaper-v1.0.2.zip` をダウンロードします。
3. Lively で **「+」** をクリックし、アーカイブをドロップ（またはファイルを選択）します。
4. 完了 — 壁紙をダブルクリックして適用します。

## 設定

壁紙を右クリック → **「カスタマイズ」** で設定パネルを開きます。主なセクション：

| セクション | 設定できる項目 |
|---|---|
| 動画 | 動画選択、速度、ミラー、フレームスキップ |
| 文字 | サイズ、文字セット、文字フレームスキップ |
| 色 | 明るさ、コントラスト、彩度、反転、色相シフト |
| グロー | グロー、ぼかし、エッジグロー、ビネット、グレイン、スキャンライン |
| モーション | パララックス、遠近法、波、呼吸、モーションブラー |
| サウンド | ベース反応、スペクトル、文字サイズ、カメラシェイク |
| VHS | スタイル、強度、ノイズ、トラッキングバー、色収差 |
| CRT | 曲率（−100…+100）、トリミング補正（ズーム） |
| パーティクル | スタイル、数、速度、音の反応 |
| システム | 自動保存、エクスポート／インポート、バッテリー節約、FPS 制限 |

## 多言語対応

設定パネルは **46 言語** に翻訳されています。言語は Lively の設定（言語）で切り替えます。

## 動作環境

- **Windows 10/11**（他の OS はサポートされません）
- Lively Wallpaper 2.x
- WebGL 対応の GPU（GPU レンダリング用。CPU フォールバックあり）

## フィードバック

バグを見つけた、またはアイデアがある？ [issue を作成](../../issues) — 何が起きたか記述してください。どんなフィードバックでもプロジェクトの改善に役立ちます。

## ライセンス

[LICENSE](LICENSE) ファイルをご覧ください。著作権 © BADABAK Studio。

コードの改変時、およびソーシャルネットワーク（TikTok、YouTube、Telegram など）でのプロジェクト紹介時は、**作者を明記する必要があります**：BADABAK Studio。

## クレジット

オープンソースプロジェクト [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) をベースにしています — スタート地点をありがとうございます。
