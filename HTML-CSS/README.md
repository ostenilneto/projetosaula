# HTML e CSS

## Anotações

| Arquivo | Assuntos |
|---|---|
| [Html5 tags basicas.txt](Html5%20tags%20basicas.txt) | Estrutura, textos, links e âncoras, listas, tabelas, formulários (todos os tipos de `input`, `select`, `textarea`, `label`, `fieldset`), tags semânticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), vídeo/áudio, `picture`, meta tags Open Graph, introdução ao Flexbox |
| [CSS conceitos.txt](CSS%20conceitos.txt) | CSS inline/interno/externo, seletores (id, classe, atributo, pseudo-classes e pseudo-elementos, `:not`, `:nth-child`), cores (RGB, RGBA, hex), bordas, box model e `box-sizing`, tipografia, Google Fonts, tabelas e formulários, media queries (largura, orientação, aspect-ratio, print), unidades (`px`, `em`, `rem`, `vh/vw`), variáveis CSS, vídeo responsivo 16:9, `min()`, `max()`, `calc()`, gradientes, `@keyframes`, `transition`, `transform`, CSS Grid e `grid-template-areas` |

## Arquivos de teste

| Arquivo | O que pratica |
|---|---|
| [inicio.html](inicio.html) + [estilo.css](estilo.css) | Layout com **CSS Grid** e `grid-template-areas` (cabeçalho, menu, conteúdo, anúncio e rodapé), reorganizado por `@media (max-width:750px)` |
| [teste.html](teste.html) | Playground: balão de conversa com `::after`, tabela zebrada com `nth-child`, formulário com validação nativa (`required`, `minlength`, `pattern`, `min/max`, `step`), selo girado com `transform: rotate(45deg)` |

> Os dois arquivos usam o mesmo `estilo.css`.

## Projetos (layouts)

### Awax — [Awax/home.html](Awax/home.html)
Landing page de agência, de uma página só, feita a partir dos mockups [LAYOUT_DESKTOP.jpg](Awax/LAYOUT_DESKTOP.jpg) e [LAYOUT_MOBILE.jpg](Awax/LAYOUT_MOBILE.jpg). É o maior projeto da pasta (~1100 linhas de CSS).

- **Seções:** banner com slides, About us, Services, Our Projects (galeria com filtros e overlay no hover), Our Team, Happy Clients (depoimentos), logos de empresas, tabela de preços, Premium, Some Facts, compartilhamento social, contato, mapa e rodapé com newsletter.
- **Técnicas:** Flexbox em quase tudo, `transform` nos efeitos de hover, fonte Montserrat (Google Fonts), nomenclatura de classes estilo BEM (`section-projects--photo`).
- **Responsivo:** breakpoints em `max-width: 450px` (celular) e `450px–800px` (tablet).
- **JS:** só o botão do menu mobile, que alterna `display: flex/none` na `nav`.
- **Pendente:** os sliders (`.sliders`, `.sliders-pointers`) estão só no HTML/CSS; ainda falta o JS que troca de slide ao clicar nos pontos.

### MediCenter — [medicenter/index.html](medicenter/index.html)
Template de clínica médica, com cabeçalho, banner com 3 caixas (emergência, horário dos médicos, horário de funcionamento), últimas notícias, sidebar (departamentos e agendamento) e rodapé com widgets.

- **Técnicas:** Flexbox, componente reutilizável `widget` (`widget_title`, `widget_title_bar`, `widget_body`), menu hambúrguer feito com 3 `div.mm_line`.
- **Responsivo:** `@media (max-width:600px)`.

### MediCenter (versão pronta) — [php_medicenter_pronto/index.html](php_medicenter_pronto/index.html)
Versão de referência do mesmo layout, que veio do material do curso (o "pronto" no nome e a pasta `__MACOSX` indicam isso). Serve para comparar com a minha versão em `medicenter/`. O nome tem "php" porque esse layout é reaproveitado mais à frente no módulo de PHP.

### Starbucks — [Starbucks/index.html](Starbucks/index.html)
Página promocional (layout da Nicepage), com cabeçalho com busca, banner "Happy Hour" com 3 imagens e 5 áreas alternando texto e imagem.

- **Técnicas:** **CSS Grid** (`grid-template-columns`) combinado com Flexbox, imagens de fundo por área.
- **Responsivo:** é o projeto com mais breakpoints: `≤425px`, `426–768px` e `769–1140px`.

### B7Burger (ONBurger) — [html-b7burger/index.html](html-b7burger/index.html)
Landing page de hamburgueria feita em março de 2024 a partir do design no Figma ([b7burger.fig](html-b7burger/b7burger.fig)). As seções são cabeçalho com menu, hero, campo de busca, vitrine de produtos e rodapé.

- **Técnicas:** HTML semântico (`header`, `nav`, `section`, `main`, `footer`), Flexbox, vitrine em **CSS Grid** (`grid-template-columns`) e fontes Calistoga + Inter (Google Fonts).
- **Responsivo:** `@media (max-width: 820px)` e `(max-width: 500px)`.
- **Origem:** era o repositório separado `ostenilneto/html-b7burger`, já excluído do GitHub (12 commits, de 26 a 28/03/2024). Foi trazido para cá **com o histórico** via `git subtree`, e os commits antigos aparecem no `git log` do projetosaula. Nesses commits, os arquivos estavam na raiz, então `git log -- HTML-CSS/html-b7burger/...` só mostra os commits a partir do merge.

## Correções feitas (30/11/2026)

Erros que estavam nas anotações e no código, **já corrigidos**. A tabela fica como registro do que era errado e por quê:

| Onde | Estava escrito | Correto |
|---|---|---|
| CSS conceitos, `estilo.css` | `:houver` | `:hover`. Com a grafia errada, o CSS ignora a regra **sem dar erro**, e por isso o hover da tabela em `teste.html` não funcionava. No `estilo.css`, o hover também foi movido para depois das listras (`nth-child`): com a mesma especificidade, vence a regra que vem por último |
| CSS conceitos | `aspect-radio`, `min-aspect-radio` | `aspect-ratio`, `min-aspect-ratio` |
| CSS conceitos | `widht` | `width` |
| CSS conceitos | `border-shadow` | `box-shadow` |
| CSS conceitos | `margins: 10px` | `margin: 10px` |
| CSS conceitos | `text-align: hight` | `text-align: right` |
| CSS conceitos | `@media (min-width: 700px and 1000px)` | `@media (min-width: 700px) and (max-width: 1000px)` |
| CSS conceitos (BOX-SIZING) | as duas linhas dizem `content-box` | a segunda é `border-box` (conteúdo + padding + borda cabem no `width`) |
| CSS conceitos (`@keyframes`) | `top:200; left:200` | precisa de unidade: `200px` |
| CSS conceitos (engines) | Chrome e Opera = Webkit; Edge = EdgeHTML | Hoje Chrome, Opera e Edge usam **Blink**; Safari usa WebKit; Firefox usa Gecko |
| HTML tags | `<ol type:"1">`, `<ol start:"45">` | atributos usam `=`: `type="1"`, `start="45"` |
| `teste.html` | `<label>` duplicado antes de "Idade" | `<label>` sobrando removido |
| `teste.html` | `pattern="(^...$")` no e-mail, com as aspas fora do lugar | `pattern="^...$"`. O atributo estava quebrado |
| `estilo.css` | `.tabela tbody tr:nth-child(odd)` | a tabela não tinha a classe `tabela`; agora tem (`<table class="tabela">`) |
