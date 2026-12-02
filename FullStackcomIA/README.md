# Full Stack com IA

Projetos dos estudos de Full Stack com IA.

## Projetos

### Landing page de app fitness — [LandingPage/index.html](LandingPage/index.html)

Página de divulgação de um aplicativo fitness fictício, com HTML e CSS puros, sem JavaScript. Os arquivos são de junho de 2026.

- **Seções:**
  - Cabeçalho com o logo "F" num círculo e o botão "Baixar o app".
  - Topo com três colunas: o título, o print principal do app e a lista Saúde / Exercício / Amigos.
  - Três blocos de funcionalidades (calorias, treinos e compartilhar com amigos), cada um com um print e um texto, alternando o lado da imagem.
  - Chamada final "Baixar o app" / "Totalmente gratuito" e o rodapé.
- **Técnicas:**
  - HTML semântico: `header`, `main`, `section` com `aria-label`, `article`, `footer`. Os prints têm texto alternativo.
  - Layout todo em Flexbox. Nos blocos de funcionalidades, a imagem troca de lado com `row-reverse` (classe `feature-item-reverse`).
  - Fonte Roboto, do Google Fonts. Container com `max-width: 1100px`. Imagens limitadas com `min(100%, 360px)`.
- **Responsivo:**
  - Começa pelo celular, com tudo em uma coluna e centralizado.
  - A partir de 900px, as colunas ficam lado a lado. A media query usa a sintaxe de intervalo `@media (width > 900px)`.
- **Imagens:** [LandingPage/images/](LandingPage/images/), com quatro prints do app (`print_1.png` a `print_4.png`).
- **Links:** os botões "Baixar o app" ainda apontam para `#`.

> O zip original trazia o `.DS_Store` e a pasta `__MACOSX/`, que são lixo do macOS. Eles ficam fora do Git pelo `.gitignore`.

## Como abrir

Abra o `LandingPage/index.html` direto no navegador, ou use o Live Server do VS Code.
