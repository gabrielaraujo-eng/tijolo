# TIJOLO

> Um pequeno estudo sobre ficar: uma sala comum, um tijolo imóvel e o tempo passando.

![Linguagem principal](https://img.shields.io/github/languages/top/gabrielaraujo-eng/tijolo) ![Linguagens](https://img.shields.io/github/languages/count/gabrielaraujo-eng/tijolo) ![Tamanho do código](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/tijolo) ![Publicação no GitHub Pages](https://github.com/gabrielaraujo-eng/tijolo/actions/workflows/pages.yml/badge.svg)

**[▶ Abrir TIJOLO no GitHub Pages](https://gabrielaraujo-eng.github.io/tijolo/)** — disponível depois de ativar o Pages nas configurações do repositório.

## Sobre o jogo

Você é um tijolo no canto de uma sala. Não pode andar, tocar nos objetos nem mudar o que acontece. Pode apenas olhar ao redor enquanto a luz muda e a casa segue sua rotina.

Não há objetivos, missões, pontuação ou progressão. A imobilidade faz parte da experiência.

![Cena real da sala desenhada pelo jogo](assets/tijolo-cena.png)

## O que acontece

- A luz e a vista pela janela mudam com a passagem do tempo.
- A sala contém janela, sofá, televisão, mesa, porta, tapete, planta e decoração.
- Acontecimentos passivos aparecem espaçados: a televisão pisca, a cortina se move, uma sombra passa, um gato cruza a sala ou começa a chover.
- Sons ambientes e sinais sonoros são gerados pelo navegador depois que você inicia a experiência.
- O menu de pausa interrompe os eventos e suspende o áudio.
- O registro local mostra tempo observado, eventos, ajustes da câmera, sessões e as movimentações do tijolo — que permanecem em zero.

## Controles

**Computador**

- Mova o mouse para olhar ao redor.
- Use as setas ou `W`, `A`, `S`, `D` para ajustar a direção do olhar.
- Pressione `Esc` para pausar ou continuar.

**Celular e tablet**

- Arraste o dedo sobre a cena para olhar ao redor.
- A posição do tijolo não muda; não há controles de movimento.

## Configurações e dados locais

As configurações incluem sensibilidade, volumes separados para ambiente, eventos e interface, qualidade visual, inversão do eixo vertical e tela cheia. As preferências e as estatísticas ficam no `localStorage` deste navegador. O jogo não usa servidor, conta, API ou banco de dados.

## Tecnologias

- HTML5 e CSS3.
- JavaScript puro com módulos ES6.
- Canvas 2D para desenhar a sala.
- Web Audio API para áudio procedural.
- `localStorage` para preferências e estatísticas locais.

O projeto não usa frameworks, bibliotecas externas, etapa de build ou dependências de instalação.

## Estrutura

```text
.
├── .github/workflows/pages.yml
├── assets/tijolo-cena.png
├── css/style.css
├── js/
│   ├── audio.js
│   ├── camera.js
│   ├── environment.js
│   ├── events.js
│   ├── main.js
│   ├── settings.js
│   └── statistics.js
├── index.html
├── robots.txt
└── sitemap.xml
```

## Executar localmente

Sirva a pasta com qualquer servidor estático. Por exemplo, com Python:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Não é necessário instalar pacotes para jogar.

## GitHub Pages

O workflow de publicação já está em `.github/workflows/pages.yml`. Para habilitar o site, abra **Settings → Pages** no repositório e escolha **GitHub Actions** em **Build and deployment**. Depois da ativação, cada envio para `main` pode publicar a versão atual.

## Créditos

Projeto experimental de navegador, feito para existir sem pedir nada ao jogador.
