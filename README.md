# Projetos de estudo — Full Stack B7Web

Repositório com as anotações e os projetos práticos do curso **Full Stack da B7Web**.
Os primeiros commits são de maio de 2021; em novembro de 2026 recomecei o curso a partir daqui.

## Estrutura

| Pasta | Conteúdo | Documentação |
|---|---|---|
| [HTML-CSS/](HTML-CSS/) | Anotações de HTML5 e CSS + 5 layouts (Awax, MediCenter, Starbucks, B7Burger) | [HTML-CSS/README.md](HTML-CSS/README.md) |
| [JS/](JS/) | Anotações de JavaScript + 6 projetos práticos (Menu, Slide Show, Fetch, Pizzaria, Urna, Validador) | [JS/README.md](JS/README.md) |
| [Git_GitHub/](Git_GitHub/) | Anotações de comandos Git/GitHub | [Git_GitHub/README.md](Git_GitHub/README.md) |
| [PHP/](PHP/) | Projetos de PHP: Devsbook orientado a objetos (`php_devsbook-oo`), Devsbook em MVC (`php_devsbook_mvc`) e Laravel (`inicio`, `crud`). Vieram de repositórios separados, incorporados com histórico | [PHP/README.md](PHP/README.md) |
| [Portifolio_site/](Portifolio_site/) | Portfólio pessoal para ostenilneto.com.br, com layout próprio em HTML, CSS e JS puros (sem frameworks) e 10 projetos entre web e Delphi. Começou em fev/2024 como "ON.Tec" sobre um tema pronto, num repositório separado incorporado com histórico; em dez/2026 foi refeito do zero. Abrir o `index.html` no navegador. O formulário de contato envia por PHP (PHPMailer); falta configurar o e-mail na Hostinger | [Portifolio_site/README.md](Portifolio_site/README.md) |
| [FullStackcomIA/](FullStackcomIA/) | Estudos de Full Stack com IA: landing page de um app fitness em HTML e CSS puros, com Flexbox e responsiva a partir de 900px | [FullStackcomIA/README.md](FullStackcomIA/README.md) |
| [Docker/](Docker/) | `Docker.txt`, ainda **vazio** (módulo não iniciado) | — |

## Onde eu parei

Situação em 30/11/2026:

- O módulo de **JavaScript está fechado**: as anotações da Urna Eletrônica, último tópico do [JS/JavaScript.txt](JS/JavaScript.txt), foram escritas, e os erros das anotações antigas foram corrigidos (ver "Correções feitas" nos READMEs de cada pasta).
- O **Laravel** parou no "Create" do CRUD ([PHP/laravel/crud](PHP/laravel/crud/)). É o próximo ponto de retomada.
- Depois vem o **Docker**, que já tem a pasta criada.

## Progresso por módulo

- [x] HTML5 — tags, formulários, semântica, mídia
- [x] CSS — seletores, box model, flexbox, grid, responsividade, animações, variáveis
- [x] Layouts — Awax, MediCenter, Starbucks, B7Burger
- [x] Git e GitHub — comandos básicos, branch, remoto, fork e pull request
- [x] JavaScript — fundamentos, DOM, eventos, arrays/objetos, ES6+, Promises, Fetch, async/await
- [x] Projetos JS — Menu, Slide Show, Fetch, Pizzaria, Urna, Validador
- [x] PHP — Devsbook (OO e MVC)
- [ ] Laravel — Blade e componentes feitos; o CRUD parou no Create
- [ ] Docker
- [ ] Próximos módulos do curso

## Como rodar os projetos

São todos estáticos (HTML + CSS + JS puro), sem build e sem dependências:

- abrir o `index.html` (ou `home.html`, no caso do Awax) direto no navegador, **ou**
- usar a extensão **Live Server** do VS Code (botão direito → *Open with Live Server*). É a opção recomendada para o projeto de Fetch, porque requisições funcionam melhor servidas por HTTP do que por `file://`.

## Arquivos que saíram do Git (30/11/2026)

Estes arquivos eram lixo de sistema ou binários pesados e deixaram de ser versionados. O `.gitignore` foi ampliado para que não voltem.

| Arquivo | O que foi feito |
|---|---|
| `Git_GitHub/Git-2.31.1-64-bit.exe` | Instalador do Git (~48 MB). Saiu do Git, mas **continua no disco** (`git rm --cached`) |
| `.vscode/settings.json` | Estava no `.gitignore`, mas tinha sido commitado antes da regra. Saiu do Git e continua no disco |
| `HTML-CSS/php_medicenter_pronto/__MACOSX/` e os `.DS_Store` | Metadados de macOS que vieram no zip do curso. Apagados |
| `JS/Compra de Pizza/images/Thumbs.db` | Cache de miniaturas do Windows. Apagado |

O `.exe` continua no **histórico** dos commits antigos, então o clone completo do repositório ainda baixa esses ~48 MB. Remover de vez exigiria reescrever o histórico (`git filter-repo`) e fazer push forçado.
