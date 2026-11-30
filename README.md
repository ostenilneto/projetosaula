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
| [Docker/](Docker/) | `Docker.txt`, ainda **vazio** (módulo não iniciado) | — |

## Onde eu parei

Pela ordem das anotações em [JS/JavaScript.txt](JS/JavaScript.txt), o último tópico é **"Prática - Urna Eletrônica"**, com o título já criado e o conteúdo ainda vazio. O projeto da urna está pronto em [JS/Urna Eletrônica/](JS/Urna%20Eletrônica/), então o próximo passo é:

1. Revisar os pontos marcados como "para revisar" nos READMEs de cada pasta (há alguns erros nas anotações antigas).
2. Escrever as anotações da Urna Eletrônica no `JavaScript.txt`. O resumo do funcionamento já está em [JS/README.md](JS/README.md#5-urna-eletrônica).
3. Seguir para o próximo módulo do curso. Docker já tem a pasta criada.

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
