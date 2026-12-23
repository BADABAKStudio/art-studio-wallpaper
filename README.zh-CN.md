# Art Studio Wallpaper

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> 将您选择的视频与 ASCII 图形结合，打造独特的动态壁纸。Art Studio Wallpaper 内置音乐可视化工具，可应用于您的视频和 ASCII 风格。

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** 可将任何视频变成桌面上的动态 ASCII 图形。挑选视频、调整风格、开启音乐反应 —— 获得属于您自己的复古艺术壁纸。

**作者：** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## 功能

- **30 种字符集（RAMPS）** — 从细小的点到密集的方块
- **10 种粒子样式** — 雨、雪、火、火花等
- **VHS 效果** — 4 种风格（经典、倒带、色度、跟踪），可调节噪点、跟踪条和色差
- **CRT 光学** — 老式电视机的凸凹畸变，带裁剪补偿（凸/凹、手动缩放）
- **音频反应** — 音乐可视化：频谱控制符号大小、低音控制发光、峰值触发镜头抖动
- **丰富的设置** — 亮度、对比度、饱和度、反色、发光、噪点、扫描线、故障、波浪、视差、光标等
- **跳帧** — 符号和视频分别可调，适配您的硬件
- **省电模式** 和 FPS 限制
- **设置自动保存** — 设置绑定到壁纸实例，重启后保留

## 演示

> **这只是功能的一小部分。** 全部展示需要很长时间：设置和效果远超短视频所能容纳。下面是三个关键片段。

**光学畸变（凸与凹）— 老式电视的 CRT 效果：**

![crt](demos/demo-crt.gif)

**粒子与声音反应 — 音乐反应性：**

![particles](demos/demo-particles-audio.gif)

**噪点、故障、暗角 — 氛围效果：**

![effects](demos/demo-effects.gif)

## 安装

1. 安装 [Lively Wallpaper](https://rocksdanister.github.io/lively/)。
2. 从 [Releases](../../releases) 下载 `Art-Studio-Wallpaper-v1.0.2.zip`。
3. 在 Lively 中点击 **「+」** 并拖入压缩包（或选择文件）。
4. 完成 — 双击壁纸即可应用。

## 配置

右键壁纸 → **「自定义」** 打开设置面板。主要部分：

| 部分 | 可配置内容 |
|---|---|
| 视频 | 视频选择、速度、镜像、跳帧 |
| 字符 | 大小、字符集、字符跳帧 |
| 颜色 | 亮度、对比度、饱和度、反色、色调偏移 |
| 发光 | 发光、模糊、边缘发光、暗角、噪点、扫描线 |
| 运动 | 视差、透视、波浪、呼吸、运动模糊 |
| 音频 | 低音反应、频谱、符号大小、镜头抖动 |
| VHS | 风格、强度、噪点、跟踪条、色差 |
| CRT | 曲率（−100…+100）、裁剪补偿（缩放） |
| 粒子 | 样式、数量、速度、声音反应 |
| 系统 | 自动保存、导出/导入、省电、FPS 限制 |

## 本地化

设置面板已翻译为 **46 种语言**。语言通过 Lively 设置（语言）切换。

## 系统要求

- **Windows 10/11**（不支持其他操作系统）
- Lively Wallpaper 2.x
- 支持 WebGL 的显卡（用于 GPU 渲染；有 CPU 回退方案）

## 反馈

发现了错误或有想法？[提交 issue](../../issues) — 描述发生了什么，我们会查看。任何反馈都有助于改进项目。

## 许可证

参见 [LICENSE](LICENSE) 文件。版权所有 © BADABAK Studio。

修改代码或在社交网络（TikTok、YouTube、Telegram 等）展示项目时，**必须注明作者**：BADABAK Studio。

## 致谢

基于开源项目 [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — 感谢这个起点。
