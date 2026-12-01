# Portfólio — ostenilneto.com.br

Portfólio pessoal de **Ostenil Neto**, que vai ser publicado em **ostenilneto.com.br** (hospedagem Hostinger). É uma página única, feita sobre o tema gratuito **DevFolio**, da [BootstrapMade](https://bootstrapmade.com/devfolio-bootstrap-portfolio-html-template/), com o conteúdo trocado pelo real.

Origem: começou em fevereiro de 2024 como "ON.Tec", no repositório separado `ostenilneto/Portifolio_site`, já excluído do GitHub. Foi incorporado aqui com o histórico via `git subtree`. Em dezembro de 2026, a marca ON.Tec saiu e o site virou portfólio pessoal.

**Como abrir:** basta abrir o [index.html](index.html) no navegador. É todo estático, sem build. Com a extensão Live Server do VS Code, funciona igual.

## Estrutura

```
index.html          página única: Início, Sobre, Projetos e Contato (navegação por âncoras)
css/style.css       estilo do tema DevFolio (não mexer: ajustes vão no custom.css)
css/custom.css      ajustes próprios: cards de projetos, tags, avatar com iniciais
css/style-*.css     o tema em outras cores (green, orange, purple, red, sky-blue); nenhuma em uso
js/main.js          comportamento da página (jQuery)
contactform/        validação e envio do formulário de contato
lib/                bibliotecas de terceiros (Bootstrap, jQuery, ícones, plugins)
img/                fundo do topo e do contato, favicon
img/projetos/       prints dos projetos (JPG 960px, gerados com o Edge em modo headless)
```

## Seções

| Seção | Conteúdo |
|---|---|
| Topo | Nome e frases digitadas automaticamente (Typed.js): *Desenvolvedor Full Stack*, *PHP e Laravel*, *JavaScript*, *Delphi e SQL*. O Typed.js separa as frases por **vírgula**. Botão "Ver projetos" |
| Sobre | Avatar com as iniciais (até ter uma foto), nome, perfil, e-mail, GitHub, barras de habilidades e o texto "Sobre mim" (**rascunho, revisar**) |
| Projetos | 8 cards com print (amplia no clique, via Lightbox), tecnologias, descrição e link "Ver código" para o GitHub |
| Contato | Formulário (**ainda não envia**, veja abaixo), WhatsApp, e-mail e GitHub |
| Rodapé | © Ostenil Neto e o crédito "Designed by BootstrapMade", que a [licença](https://bootstrapmade.com/license/) do tema gratuito exige manter |

### Projetos em destaque

| Projeto | Tecnologias | Código |
|---|---|---|
| Devsbook (rede social, versões OO e MVC) | PHP, MySQL, MVC, AJAX | [projetosaula/PHP](https://github.com/ostenilneto/projetosaula/tree/master/PHP) |
| Sistema de Relatórios (concessionária) | Delphi, FireDAC, Oracle | [delphi_relatorios_4.0](https://github.com/ostenilneto/delphi_relatorios_4.0) |
| Placar de Vendas (campanha) | Delphi, VCL | [delphi_automatizacao_placarvw](https://github.com/ostenilneto/delphi_automatizacao_placarvw) |
| CRUD com Laravel (em andamento) | Laravel 11, Eloquent, Blade | [projetosaula/PHP/laravel/crud](https://github.com/ostenilneto/projetosaula/tree/master/PHP/laravel/crud) |
| Pizzaria | JavaScript, DOM | [projetosaula/JS/Compra de Pizza](https://github.com/ostenilneto/projetosaula/tree/master/JS/Compra%20de%20Pizza) |
| Urna Eletrônica | JavaScript, DOM | [projetosaula/JS/Urna Eletrônica](https://github.com/ostenilneto/projetosaula/tree/master/JS/Urna%20Eletr%C3%B4nica) |
| ONBurger | HTML, CSS Grid, Figma | [projetosaula/HTML-CSS/html-b7burger](https://github.com/ostenilneto/projetosaula/tree/master/HTML-CSS/html-b7burger) |
| Página Promocional (Starbucks) | HTML, CSS Grid | [projetosaula/HTML-CSS/Starbucks](https://github.com/ostenilneto/projetosaula/tree/master/HTML-CSS/Starbucks) |

Os prints dos projetos web foram tirados dos próprios projetos. O da Urna foi tirado com um voto digitado, e o do Devsbook a partir do layout estático da pasta `_MODELO`, porque ele precisa de MySQL para rodar. Os dois de Delphi são as imagens de *Social Preview* dos repositórios.

## Bibliotecas (pasta `lib/`)

| Biblioteca | Para quê |
|---|---|
| Bootstrap 4.1.3 + Popper | Grid, menu responsivo e *scrollspy* |
| jQuery 3.3.1 + jQuery Migrate | Base do `main.js` |
| Font Awesome e Ionicons | Ícones |
| Typed.js | Frases digitadas no topo |
| Lightbox | Ampliar os prints dos projetos |
| Easing | Rolagem suave |
| Counter-Up, Waypoints, Owl Carousel | Não são mais usados na página, mas o `main.js` ainda chama os três. Saem na etapa de atualizar as bibliotecas |

## Plano até publicar

1. ✅ **Conteúdo real**: marca pessoal, projetos, sobre, contato, `lang="pt-BR"`, meta tags de busca e de prévia de link. Também saíram a ON.Tec, os serviços, os contadores, os depoimentos e o blog do tema, e as imagens sem uso.
2. **Atualizar as bibliotecas**: o jQuery 3.3.1 tem falhas de segurança conhecidas (corrigidas a partir da 3.5) e o Bootstrap 4 não recebe atualizações desde 2023.
3. **Formulário de contato em PHP**: criar o `contactform/contactform.php` com PHPMailer, enviando pelo SMTP de um e-mail do domínio na Hostinger. A senha fica num arquivo só no servidor, fora do Git.
4. **Publicar**: GitHub Actions enviando só esta pasta por FTP para a Hostinger a cada push, com os dados de FTP em *secrets* do GitHub. No hPanel, ativar o SSL.

## Pendências de conteúdo (decisão do dono)

- **Foto**: trocar o avatar "ON" por uma foto (o comentário no `index.html` mostra onde).
- **"Sobre mim"**: o texto é um rascunho, revisar com suas palavras.
- **LinkedIn**: adicionar o link, se houver.
- **WhatsApp**: (34) 99950-7029, no "Sobre" e no "Contato". O link (wa.me) abre a conversa com uma mensagem pronta.
- **Marcas nos prints de Delphi**: aparecem o nome da concessionária e o logo da Volkswagen. Os prints já são públicos no GitHub, mas no portfólio vale ter certeza de que o cliente não se opõe.
- **Print do CRUD do Laravel**: a lista mostra posts de teste repetidos. Refazer o print quando o CRUD tiver o formulário de criação.
- **OSTEN ERP e Controle Despesa**: projetos a incluir quando houver acesso ou descrição.
