# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> 將您選擇的影片與 ASCII 圖形結合，打造獨特的動態桌布。Art Studio Wallpaper 內建音樂視覺化工具，可應用於您的影片和 ASCII 風格。

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** 可將任何影片變成桌面上的動態 ASCII 圖形。挑選影片、調整風格、開啟音樂反應 —— 獲得屬於您自己的復古藝術桌布。

**作者：** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## 功能

- **30 種字元集（RAMPS）** — 從細小的點到密集的方塊
- **10 種粒子樣式** — 雨、雪、火、火花等
- **VHS 效果** — 4 種風格（經典、倒帶、色度、追蹤），可調整噪點、追蹤條和色差
- **CRT 光學** — 老式電視機的凸凹畸變，帶裁切補償（凸／凹、手動縮放）
- **音訊反應** — 音樂視覺化：頻譜控制符號大小、低音控制發光、峰值觸發鏡頭抖動
- **豐富的設定** — 亮度、對比、飽和度、反色、發光、噪點、掃描線、故障、波浪、視差、游標等
- **跳幀** — 符號和影片分別可調，適配您的硬體
- **省電模式** 和 FPS 限制
- **設定自動儲存** — 設定綁定到桌布實例，重啟後保留

## 演示

> **這只是功能的一小部分。** 全部展示需要很長時間：設定和效果遠超短片所能容納。下面是三個關鍵片段。

**光學畸變（凸與凹）— 老式電視的 CRT 效果：**

![crt](demos/demo-crt.gif)

**粒子與聲音反應 — 音樂反應性：**

![particles](demos/demo-particles-audio.gif)

**噪點、故障、暗角 — 氛圍效果：**

![effects](demos/demo-effects.gif)

## 安裝

1. 安裝 [Lively Wallpaper](https://rocksdanister.github.io/lively/)。
2. 從 [Releases](../../releases) 下載 `Art-Studio-Wallpaper-v1.0.2.zip`。
3. 在 Lively 中點選 **「+」** 並拖入壓縮檔（或選擇檔案）。
4. 完成 — 雙擊桌布即可套用。

## 配置

右鍵桌布 → **「自訂」** 開啟設定面板。主要部分：

| 部分 | 可配置內容 |
|---|---|
| 影片 | 影片選擇、速度、鏡像、跳幀 |
| 字元 | 大小、字元集、字元跳幀 |
| 顏色 | 亮度、對比、飽和度、反色、色調偏移 |
| 發光 | 發光、模糊、邊緣發光、暗角、噪點、掃描線 |
| 運動 | 視差、透視、波浪、呼吸、運動模糊 |
| 音訊 | 低音反應、頻譜、符號大小、鏡頭抖動 |
| VHS | 風格、強度、噪點、追蹤條、色差 |
| CRT | 曲率（−100…+100）、裁切補償（縮放） |
| 粒子 | 樣式、數量、速度、聲音反應 |
| 系統 | 自動儲存、匯出／匯入、省電、FPS 限制 |

## 在地化

設定面板已翻譯為 **46 種語言**。語言透過 Lively 設定（語言）切換。

## 系統需求

- **Windows 10/11**（不支援其他作業系統）
- Lively Wallpaper 2.x
- 支援 WebGL 的顯示卡（用於 GPU 繪圖；有 CPU 備援方案）

## 回饋

發現了錯誤或有想法？[提交 issue](../../issues) — 描述發生了什麼，我們會查看。任何回饋都有助於改進專案。

## 授權

參見 [LICENSE](LICENSE) 檔案。版權所有 © BADABAK Studio。

修改程式碼或在社群網路（TikTok、YouTube、Telegram 等）展示專案時，**必須註明作者**：BADABAK Studio。

## 致謝

基於開源專案 [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — 感謝這個起點。
