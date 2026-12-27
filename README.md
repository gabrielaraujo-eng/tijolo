<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/tijolo/">
    <img src="./assets/tijolo-cena.png" alt="Banner do TIJOLO: uma sala vista por um tijolo imóvel" width="100%" />
  </a>
</p>

# TIJOLO

<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/tijolo/">▶ Jogar TIJOLO</a></strong></p>

> Uma experiência contemplativa sobre existir como um tijolo imóvel enquanto a casa segue sua rotina.

![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/tijolo)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/tijolo)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/tijolo)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/tijolo)

**[▶ Jogar agora](https://gabrielaraujo-eng.github.io/tijolo/)** · **[Ver o código no GitHub](https://github.com/gabrielaraujo-eng/tijolo)**

## Sobre o jogo

Você é um tijolo em uma sala. Não pode andar, tocar nos objetos ou mudar o que acontece. Pode apenas olhar ao redor enquanto a luz muda e a casa segue sua rotina.

Não há objetivos, missões, pontuação ou progressão. A imobilidade faz parte da experiência.

## O que o jogo oferece

- Sala desenhada em Canvas 2D, com janela, sofá, televisão, mesa, porta, tapete e decoração.
- Iluminação e vista externa que mudam com a passagem do tempo.
- Acontecimentos passivos e espaçados: televisão, cortina, sombra, gato e chuva.
- Controles de observação para mouse, teclado e toque, sem movimentação do tijolo.
- Menu de pausa, configurações de câmera e áudio, opção de tela cheia e qualidade visual.
- Registro de tempo observado, eventos, ajustes de câmera e sessões. Movimentações do tijolo ficam sempre em zero.
- Sons sintetizados pelo navegador após a primeira interação.

## Controles

| Ação | Computador | Celular e tablet |
| --- | --- | --- |
| Olhar ao redor | Mover o mouse; usar setas ou `W`, `A`, `S`, `D` | Arrastar o dedo sobre a cena |
| Pausar ou continuar | `Esc` | Botão de pausa na tela |

## Tecnologias

HTML5, CSS3 e JavaScript puro com módulos ES6. A sala é desenhada com Canvas 2D; o áudio usa Web Audio API. Não há frameworks ou bibliotecas externas.

## Estrutura

```text
.
├── assets/
│   └── tijolo-cena.png
├── css/
│   └── style.css
├── js/
│   ├── audio.js
│   ├── camera.js
│   ├── environment.js
│   ├── events.js
│   ├── main.js
│   ├── settings.js
│   └── statistics.js
└── index.html
```

## Salvamento e privacidade

As preferências e estatísticas ficam no `localStorage` deste navegador e dispositivo. O jogo não exige conta, backend ou envio de dados para um servidor.

## Créditos

Conceito e criação: **Gabriel Lúcio de Araújo** — [github.com/gabrielaraujo-eng](https://github.com/gabrielaraujo-eng).
