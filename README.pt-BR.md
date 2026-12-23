# Art Studio Wallpaper

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **Português (Brasil)** · [Русский](README.ru.md) · [Français](README.fr.md) · [한국어](README.ko.md)

![version](https://img.shields.io/github/v/release/BADABAKStudio/art-studio-wallpaper) ![platform](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-blue) ![license](https://img.shields.io/badge/license-MIT-green)

> Crie papéis de parede animados únicos combinando o vídeo escolhido com gráficos ASCII. O Art Studio Wallpaper tem um visualizador de música integrado que você pode aplicar ao seu vídeo e estilo ASCII.

![Art Studio Wallpaper preview](preview.gif)

**Art Studio Wallpaper** transforma qualquer vídeo em arte ASCII animada na sua área de trabalho. Escolha um vídeo, ajuste o estilo, ative a reatividade musical — e ganhe sua própria arte retrô como papel de parede.

**Autores:** BADABAK Studio x Yuna & (Ogurchick.dev)

---

## Recursos

- **30 conjuntos de caracteres (RAMPS)** — de pontos finos a blocos densos
- **10 estilos de partículas** — chuva, neve, fogo, faíscas e mais
- **Efeito VHS** — 4 estilos (Clássico, Rebobinar, Croma, Tracking) com ajustes de ruído, barras de tracking e aberração cromática
- **Ótica CRT** — distorção de curvatura como nos televisores antigos, com compensação de recorte (convexo/côncavo, zoom manual)
- **Reatividade musical** — visualizador de música: tamanho do símbolo pelo espectro, brilho pelos graves, tremor de câmera nos picos
- **Muitas configurações** — brilho, contraste, saturação, inversão, resplendor, grão, linhas de varredura, glitch, ondas, paralaxe, cursor e mais
- **Pulo de quadros** — separado para símbolos e vídeo, para se adaptar ao seu hardware
- **Economia de bateria** e limite de FPS
- **Salvamento automático de configurações** — as configurações ficam vinculadas à instância do papel de parede e sobrevivem a reinicializações

## Demonstração

> **Esta é apenas uma pequena parte da funcionalidade.** Mostrar tudo de uma vez levaria tempo: há muito mais configurações e efeitos do que cabem em clips curtos. Abaixo, três momentos-chave.

**Distorção óptica (convexa e côncava) — efeito CRT dos televisores antigos:**

![crt](demos/demo-crt.gif)

**Partículas e reação ao som — reatividade musical:**

![particles](demos/demo-particles-audio.gif)

**Grão, glitch, vinheta — efeitos atmosféricos:**

![effects](demos/demo-effects.gif)

## Instalação

1. Instale o [Lively Wallpaper](https://rocksdanister.github.io/lively/).
2. Baixe `Art-Studio-Wallpaper-v1.0.2.zip` em [Releases](../../releases).
3. No Lively clique em **"+"** e solte o arquivo (ou selecione o arquivo).
4. Pronto — dê dois cliques no papel de parede para aplicar.

## Configuração

Clique com o botão direito no papel de parede → **"Personalizar"** abre o painel de configurações. Seções principais:

| Seção | O que você pode configurar |
|---|---|
| Vídeo | seleção de vídeo, velocidade, espelho, pulo de quadros |
| Caracteres | tamanho, conjunto de caracteres, pulo de quadros de caracteres |
| Cor | brilho, contraste, saturação, inversão, deslocamento de matiz |
| Resplendor | resplendor, desfoque, brilho de bordas, vinheta, grão, linhas de varredura |
| Movimento | paralaxe, perspectiva, ondas, respiração, desfoque de movimento |
| Som | reação de graves, espectro, tamanho do símbolo, tremor de câmera |
| VHS | estilo, força, ruído, barras de tracking, aberração cromática |
| CRT | curvatura (−100…+100), compensação de recorte (zoom) |
| Partículas | estilo, quantidade, velocidade, reação ao som |
| Sistema | salvamento automático, exportar/importar, economia de bateria, limite de FPS |

## Localização

O painel de configurações está traduzido para **46 idiomas**. O idioma é alterado nas configurações do Lively (Idioma).

## Requisitos

- **Windows 10/11** (outros sistemas operacionais não são suportados)
- Lively Wallpaper 2.x
- Uma GPU com suporte a WebGL (para renderização GPU; há alternativa em CPU)

## Comentários

Encontrou um erro ou tem uma ideia? [Abra um issue](../../issues) — descreva o que aconteceu e nós daremos uma olhada. Qualquer comentário ajuda a melhorar o projeto.

## Licença

Consulte o arquivo [LICENSE](LICENSE). Copyright © BADABAK Studio.

Ao modificar o código, bem como ao exibir o projeto em redes sociais (TikTok, YouTube, Telegram e outras), **você deve creditar o autor**: BADABAK Studio.

## Créditos

Baseado no projeto de código aberto [ogurchickdev/ASCII-art](https://github.com/ogurchickdev/ASCII-art) — obrigado pelo ponto de partida.
