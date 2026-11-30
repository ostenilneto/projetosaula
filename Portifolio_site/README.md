# Portfólio "ON.Tec"

Site de portfólio pessoal, de uma página só, feito em **fevereiro de 2024** sobre o tema gratuito **DevFolio**, da [BootstrapMade](https://bootstrapmade.com/devfolio-bootstrap-portfolio-html-template/). Veio do repositório separado `ostenilneto/Portifolio_site`, já excluído do GitHub, e foi incorporado aqui com o histórico via `git subtree`.

**Como abrir:** basta abrir o [index.html](index.html) no navegador. É todo estático, sem build. Com a extensão Live Server do VS Code, funciona igual.

## Estrutura

```
index.html          página única com todas as seções (navegação por âncoras #home, #about...)
blog-single.html    página de post do blog (ainda 100% conteúdo de exemplo do tema)
css/style.css       estilo do tema (cor principal azul)
css/style-*.css     o mesmo tema em outras cores (green, orange, purple, red, sky-blue); nenhuma está em uso
js/main.js          comportamento da página (jQuery)
contactform/        validação e envio do formulário de contato
lib/                bibliotecas de terceiros (Bootstrap, jQuery, ícones, plugins)
img/                imagens do tema (fundos, fotos de exemplo, favicon)
```

## O que já foi personalizado

| Parte | Conteúdo |
|---|---|
| Título da aba e marca do menu | **ON.Tec** |
| Menu | Traduzido: Início, Sobre, Serviços, Projetos, Blog, Contato |
| Topo (hero) | Nome "ON.Tec" e frases digitadas automaticamente (Typed.js): *Desenvolvimento de Sites e Sistemas \| WEB e Mobile*, *Terceirização TI*, *Gestão \| Instalação \| Atualização de Servidores*, *Consultoria em TI*. A imagem de fundo é a `intro-bg2.jpg` |
| Sobre: dados | Nome, perfil ("full stack developer"), e-mail e telefone de contato |
| Sobre: habilidades | Barras de progresso: HTML 100%, CSS3 100%, JavaScript 90%, PHP 70%, Delphi 70%, Banco de dados SQL (Oracle/MySQL/PostgreSQL) 100% |

## O que ainda é conteúdo de exemplo do tema

- **Foto do "Sobre":** é a `img/testimonial-2.jpg`, uma foto de exemplo do tema.
- **Texto "Sobre mim":** ainda está em *lorem ipsum*.
- **Serviços:** os 6 cards (Web Design, Web Development, Photography...), em inglês e com descrição em *lorem ipsum*. Vale trocar pelos serviços do topo (sites e sistemas, terceirização, servidores, consultoria).
- **Contadores:** 450 trabalhos, 15 anos de experiência, 550 clientes, 36 prêmios. São números de exemplo.
- **Projetos:** 6 itens fictícios de 2017/2018 com imagens `work-*.jpg` (o lightbox amplia ao clicar).
- **Depoimentos:** "Xavi Alonso" e "Marta Socrate", fictícios.
- **Blog:** 3 cards de "Morgan Freeman" e a página `blog-single.html` inteira.
- **Contato:** endereço de Boston, telefone (617) e `contact@example.com`; os ícones de redes sociais estão sem link.
- **Rodapé:** créditos e propaganda da versão paga da BootstrapMade. Os créditos ("Designed by BootstrapMade") devem ficar, porque a [licença](https://bootstrapmade.com/license/) do tema gratuito exige.

## Bibliotecas usadas (pasta `lib/`)

| Biblioteca | Para quê |
|---|---|
| Bootstrap 4.1.3 + Popper | Grid, componentes, menu responsivo (colapso) e *scrollspy* |
| jQuery 3.3.1 + jQuery Migrate | Base de todo o `main.js` |
| Font Awesome e Ionicons | Ícones |
| Animate.css | Animações em CSS |
| Typed.js | Efeito de digitação das frases no topo |
| Owl Carousel 2.3.4 | Carrossel automático dos depoimentos |
| Lightbox | Ampliar as imagens dos projetos |
| Counter-Up + Waypoints | Números dos contadores sobem quando a seção aparece na tela |
| Easing | Curvas de animação do scroll suave (`easeInOutExpo`) |

## O que o `js/main.js` faz

- **Menu:** fica transparente no topo e ganha fundo ao rolar mais de 50px (troca `navbar-trans` por `navbar-reduce`).
- **Scroll suave:** os links com a classe `js-scroll` rolam até a seção, descontando a altura do menu. No celular, o menu fecha após o clique.
- **Scrollspy:** marca no menu a seção que está visível.
- **Botão "voltar ao topo":** aparece depois de 100px de rolagem.
- **Typed.js:** lê o texto de `.text-slider-items` e separa as frases por **vírgula**.
- **Contadores** (Counter-Up) e **carrossel de depoimentos** (Owl, troca a cada 4s e pausa com o mouse em cima).

## Pontos de atenção

| Onde | Situação |
|---|---|
| Formulário de contato | **Não envia.** O `contactform.js` valida os campos e manda por AJAX para `contactform/contactform.php`, que não existe: o PHP de envio só vem na versão paga do tema. Para funcionar, é preciso escrever esse PHP (dá para fazer com o que foi visto no módulo de PHP) ou usar um serviço como Formspree |
| Frases do topo | O Typed.js separa as frases por vírgula; o `\|` aparece **literalmente** na tela ("Sistemas\|WEB e Mobile"). Se a intenção era separar, trocar por vírgula; se era só um divisor visual, está ok |
| Nome no "Sobre" | Está escrito "**OS**tenil Neto" (S maiúsculo) |
| Rótulos do "Sobre" | "Profile" e "Skill" ainda em inglês, enquanto o menu já está em português |
| Barras de PHP e Delphi | `aria-valuemax="70"` em vez de `100`. Não muda o visual (a largura vem do `style`), mas leitores de tela entendem 70 de 70 como 100% |
| `lang="en"` | A página já é majoritariamente em português; o certo seria `lang="pt-BR"` |
| `blog-single.html` | O título da aba ainda é "DevFolio Bootstrap Template" |
| `img/intro-bg - Copy.jpg` | Cópia de imagem que sobrou e não é usada |
| Dados pessoais | O e-mail e o telefone ficam visíveis no HTML, e o repositório é público. Isso é normal num portfólio, mas vale a decisão consciente |
