# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Français](README.fr.md) · **한국어**

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> 선택한 동영상을 ASCII 그래픽과 결합하여 고유한 라이브 배경화면을 만드세요. Art Studio Wallpaper에는 동영상과 ASCII 스타일에 적용할 수 있는 음악 비주얼라이저가 내장되어 있습니다.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper**는 모든 동영상을 데스크톱에서 애니메이션 ASCII 아트로 바꿉니다. 동영상을 고르고, 스타일을 조정하고, 음악 반응성을 켜면 — 나만의 레트로 아트를 배경화면으로 얻을 수 있습니다.

**제작자:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## 기능

- **30개 문자 세트 (RAMPS)** — 미세한 점부터 조밀한 블록까지
- **10가지 파티클 스타일** — 비, 눈, 불, 불꽃 등
- **VHS 효과** — 4가지 스타일 (클래식, 되감기, 크로마, 트래킹), 노이즈·트래킹 바·색수차 설정
- **CRT 광학** — 오래된 TV 같은 곡률 왜곡, 크롭 보정 포함 (오목/볼록, 수동 확대)
- **음악 반응성** — 음악 비주얼라이저: 스펙트럼에 따른 문자 크기, 저음에 따른 발광, 피크에 따른 카메라 흔들림
- **수많은 설정** — 밝기, 대비, 채도, 반전, 발광, 그레인, 스캔라인, 글리치, 파동, 패럴랙스, 커서 등
- **프레임 건너뛰기** — 문자와 동영상 각각 조절 가능, 하드웨어에 맞춤
- **배터리 절약** 및 FPS 제한
- **설정 자동 저장** — 설정이 배경화면 인스턴스에 연결되어 재부팅 후에도 유지

## 데모

> **이것은 기능의 일부분에 불과합니다.** 모든 것을 한 번에 보여주려면 오래 걸립니다: 짧은 클립에 담을 수 없는 설정과 효과가 훨씬 더 많습니다. 아래는 세 가지 핵심 장면입니다.

**광학 왜곡 (오목과 볼록) — 오래된 TV의 CRT 효과:**

![crt](demos/demo-crt.gif)

**파티클과 소리 반응 — 음악 반응성:**

![particles](demos/demo-particles-audio.gif)

**그레인, 글리치, 비네트 — 분위기 효과:**

![effects](demos/demo-effects.gif)

## 설치

1. [Lively Wallpaper](https://rocksdanister.github.io/lively/)를 설치합니다.
2. [Releases](../../releases)에서 `Art-Studio-Wallpaper-v1.0.2.zip`을 다운로드합니다.
3. Lively에서 **「+」**를 클릭하고 압축 파일을 드롭합니다 (또는 파일을 선택).
4. 완료 — 배경화면을 더블클릭하여 적용합니다.

## 설정

배경화면을 마우스 오른쪽으로 클릭 → **「사용자 지정」** 설정 패널이 열립니다. 주요 섹션:

| 섹션 | 설정 가능한 항목 |
|---|---|
| 동영상 | 동영상 선택, 속도, 미러, 프레임 건너뛰기 |
| 문자 | 크기, 문자 세트, 문자 프레임 건너뛰기 |
| 색상 | 밝기, 대비, 채도, 반전, 색조 이동 |
| 발광 | 발광, 블러, 가장자리 발광, 비네트, 그레인, 스캔라인 |
| 모션 | 패럴랙스, 원근감, 파동, 호흡, 모션 블러 |
| 소리 | 저음 반응, 스펙트럼, 문자 크기, 카메라 흔들림 |
| VHS | 스타일, 강도, 노이즈, 트래킹 바, 색수차 |
| CRT | 곡률 (−100…+100), 크롭 보정 (확대) |
| 파티클 | 스타일, 개수, 속도, 소리 반응 |
| 시스템 | 자동 저장, 내보내기/가져오기, 배터리 절약, FPS 제한 |

## 현지화

설정 패널은 **46개 언어**로 번역되어 있습니다. 언어는 Lively 설정(언어)에서 전환합니다.

## 시스템 요구 사항

- **Windows 10/11** (다른 운영체제는 지원하지 않음)
- Lively Wallpaper 2.x
- WebGL 지원 GPU (GPU 렌더링용, CPU 대체 경로 있음)

## 피드백

버그를 발견했거나 아이디어가 있나요? [이슈를 등록하세요](../../issues) — 어떤 일이 있었는지 설명해 주시면 확인하겠습니다. 모든 피드백이 프로젝트 개선에 도움이 됩니다.

## 라이선스

[LICENSE](LICENSE) 파일을 참조하세요. 저작권 © BADABAK Studio.

코드를 수정하거나 소셜 네트워크(TikTok, YouTube, Telegram 등)에서 프로젝트를 선보일 때 **저자를 명기해야 합니다**: BADABAK Studio.

## 크레딧

오픈 소스 프로젝트 [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) 기반 — 출발점을 주셔서 감사합니다.
