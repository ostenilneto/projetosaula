# PHP

Três projetos que estavam em repositórios separados e foram incorporados aqui, com histórico, via `git subtree`. Os dois primeiros são a **mesma rede social (Devsbook)** feita de dois jeitos. Vale a pena comparar como cada arquitetura resolve os mesmos problemas.

| Projeto | Período (commits) | Stack |
|---|---|---|
| [php_devsbook_mvc/](php_devsbook_mvc/) | até 14/02/2024 (base da B7Web de 2020) | PHP + MVC próprio + Hydrahon (query builder) |
| [php_devsbook-oo/](php_devsbook-oo/) | 27/02 a 25/03/2024 | PHP puro orientado a objetos + DAO + PDO |
| [laravel/](laravel/) | 03/04 a 09/04/2024 | Laravel 11 (`inicio/` e `crud/`) |

## Devsbook — a rede social

Funcionalidades presentes nas duas versões:

- **Conta:** cadastro (data no formato `dd/mm/aaaa`, convertida para `aaaa-mm-dd`), login, logout. A senha fica em `password_hash` e é conferida com `password_verify`.
- **Sessão por token:** no login é gerado um token aleatório (`bin2hex(random_bytes(16))`), que fica salvo em `$_SESSION['token']` e na coluna `users.token`. Cada página busca o usuário pelo token.
- **Feed:** posts de texto e de foto, seus e de quem você segue, ordenados por data e com paginação.
- **Interações:** curtir e descurtir (toggle), comentar (via AJAX com `fetch` + `FormData`) e excluir o próprio post, o que também apaga os likes, os comentários e o arquivo da foto.
- **Perfil:** capa, avatar, idade calculada com `DateTime::diff`, seguidores, seguindo, fotos, botão seguir/deixar de seguir.
- **Busca** de usuários por nome (`LIKE %termo%`).
- **Configurações:** editar dados, trocar senha (com confirmação), enviar avatar (200×200) e capa (850×310), recortados e redimensionados com a extensão **GD** (`imagecreatefromjpeg/png`, `imagecopyresampled`, `imagejpeg`).
- **Upload de foto no feed:** redimensiona para no máximo 800×800, mantendo a proporção.
- **Mensagens flash:** erros guardados em `$_SESSION['flash']` e mostrados uma vez.

### Banco de dados (MySQL, banco `devsbook`)

Não há um dump `.sql` no repositório. A referência é [php_devsbook_mvc/_MODELO/config_banco.txt](php_devsbook_mvc/_MODELO/config_banco.txt):

| Tabela | Colunas |
|---|---|
| `users` | id, email, password, name, birthdate, city, work, avatar, cover, token |
| `userrelations` | id, user_from (quem segue), user_to (quem é seguido) |
| `posts` | id, **id_user**, type (`text`/`photo`), created_at, body (texto ou nome do arquivo) |
| `postcomments` | id, id_post, id_user, created_at, body |
| `postlikes` | id, id_post, id_user, created_at |

> No `config_banco.txt` falta a coluna `id_user` em `Posts`, mas o código usa essa coluna nas duas versões.

A pasta `_MODELO/`, presente nos dois projetos, guarda o layout HTML/CSS estático original que foi transformado em PHP.

---

### php_devsbook-oo — orientação a objetos com DAO

Uma página `.php` por tela e um arquivo `*_action.php` por ação de formulário, no estilo "PHP clássico", mas com as regras organizadas em classes.

```
config.php                 sessão, $base (URL do site), conexão PDO, limites de imagem
models/                    classes de dados + interfaces DAO (User, Post, PostLike, PostComment, UserRelation)
  Auth.php                 checkToken(), validateLogin(), registerUser(), emailExists()
dao/*DaoMysql.php          implementações MySQL das interfaces (todo SQL fica aqui)
partials/                  header, menu, footer, feed-editor, feed-item (+ JS do feed)
index.php, perfil.php ...  páginas
*_action.php               processam POST/GET e redirecionam
ajax_*.php                 like, comentário e upload, que respondem JSON
```

**Conceitos:** classes e propriedades, **interfaces** (`UserDAO`, `PostDAO`...) com implementação MySQL (padrão **DAO**, que permite trocar o banco sem mexer nas páginas), injeção do `PDO` pelo construtor, *prepared statements* com `bindValue`, `filter_input` (`FILTER_VALIDATE_EMAIL`), `require_once`, operador `??`, paginação com `LIMIT offset, perPage`.

**Detalhe:** `findById($id, true)` monta o usuário "completo" (seguidores, seguindo e fotos). Sem o `true`, vem só o básico, o que evita consultas desnecessárias.

### php_devsbook_mvc — framework MVC próprio

Usa o esqueleto MVC da B7Web (commit inicial da B7Web, de 2020), completado nas aulas.

```
public/index.php     ponto de entrada único: session_start, autoload do Composer, rotas
public/.htaccess     manda toda URL que não for arquivo real para index.php (mod_rewrite)
src/routes.php       mapa de URLs: $router->get('/perfil/{id}', 'ProfileController@index')
src/Config.php       BASE_DIR e credenciais do banco (constantes)
core/                Router/RouterBase (casa a URL com regex e extrai {id}), Controller (render, redirect),
                     Model (Hydrahon; o nome da tabela vem da classe + "s"), Database (singleton PDO)
src/controllers/     um controller por área; o construtor exige login (UserHandler::checkLogin)
src/handlers/        regras de negócio (UserHandler, PostHandler), chamadas de forma estática
src/models/          classes vazias que só herdam de Model (User → tabela users)
src/views/pages      telas;  src/views/partials  pedaços reaproveitados (header, sidebar, feed-item...)
```

**Rotas principais:** `/`, `/login`, `/cadastro`, `/perfil[/{id}]`, `/perfil/{id}/fotos`, `/perfil/{id}/amigos`, `/perfil/{id}/follow`, `/pesquisa?s=`, `/config`, `/post/new`, `/post/{id}/delete`, `/ajax/like/{id}`, `/ajax/comment`, `/ajax/upload`, `/sair`.

**Conceitos:** padrão **MVC**, *front controller* + URLs amigáveis, roteador com parâmetros, **namespaces** e autoload **PSR-4** pelo Composer, *query builder* (`User::select()->where('email', $e)->one()`), Singleton, `extract()` para passar variáveis para a view, arrow function (`fn`).

### Comparando as duas versões

| | OO + DAO | MVC |
|---|---|---|
| Entrada | uma página `.php` por URL | tudo passa por `public/index.php` |
| URL | `perfil.php?id=3` | `/perfil/3` |
| SQL | escrito à mão nos DAOs | gerado pelo Hydrahon |
| Regras | espalhadas entre DAOs e páginas | concentradas nos handlers |
| HTML | mistura de lógica e marcação na página | só nas views |
| Itens por página | 4 | 2 |
| Paginação | começa em 1 (`?p=1`) | começa em 0 (`?page=0`) |

---

## Laravel (versão 11)

Dois projetos Laravel criados com o instalador padrão (`composer create-project`). Só os arquivos alterados nas aulas importam; o resto é o esqueleto do framework.

### laravel/inicio — rotas, controllers e Blade

| Rota | O que mostra |
|---|---|
| `/` | `welcome`: `{{ }}` (com escape) vs `{!! !!}` (HTML cru), `@if/@elseif/@else`, `@for`, `@foreach`, botão como `@component` com `@slot` |
| `/include` | `@include`, `@includeIf`, `@includeWhen`, `@includeUnless`, `@includeFirst` |
| `/components` | componente pelo jeito tradicional (`@component`) e pelo atalho `<x-teste>` com `$slot` |
| `/layout`, `/layout2` | herança de layout: `@extends('layouts.app')` + `@section('content')` / `@yield`, com `<x-nav>` e `<x-footer>` |
| `/usuarios/{qnt}` | parâmetro de rota lido via `Request` (`$r->qnt`) |
| `/exercicio/1` | exercício: lista de pessoas com `@foreach` + `@include('components.ex1', $p)` (avatares do pravatar.cc) |
| `/exercicio/2` | exercício: 55 avatares gerados com `@for` + componente |
| `/sair` | view simples |

**Arquivos que importam:** [routes/web.php](laravel/inicio/routes/web.php), [SiteController.php](laravel/inicio/app/Http/Controllers/SiteController.php), [Exercicio1Controller.php](laravel/inicio/app/Http/Controllers/Exercicio1Controller.php), [resources/views/](laravel/inicio/resources/views/).

### laravel/crud — início do CRUD com Eloquent

Até agora só tem o **Create**: o último commit é "Crud - Create".

- **Migration** [create_posts_table](laravel/crud/database/migrations/2024_04_09_201804_create_posts_table.php): tabela `posts` com `id`, `title`, `content`, `author` e `timestamps`.
- **Model** [Post](laravel/crud/app/Models/Post.php) com `$fillable` (os campos liberados para preenchimento em massa).
- **Rota** `GET /posts/create` → `PostController@create`: cria um post fixo com `new Post()` + `->save()` e mostra o resultado com `dd()`. A forma por array (`new Post($dados)`) está comentada.
- **Próximos passos naturais:** Read (listar), Update, Delete, formulário com validação, e trocar o `GET` por `POST` para criar.

---

## Como rodar

### Devsbook (as duas versões)
Precisa de Apache + PHP + MySQL (XAMPP, Laragon ou WAMP) e da extensão **GD** ativa no `php.ini`.

1. Crie o banco `devsbook` com as tabelas acima.
2. **OO:** coloque a pasta no `htdocs` e ajuste `$base` em [config.php](php_devsbook-oo/config.php). Hoje ele aponta para um IP fixo (`http://211.0.77.222/devsbook-oo`); para rodar local, use algo como `http://localhost/php_devsbook-oo`.
3. **MVC:** o `vendor/` já está versionado, então não precisa de `composer install`. `BASE_DIR` em [src/Config.php](php_devsbook_mvc/src/Config.php) espera a pasta em `/devsbook/public`, então renomeie a pasta ou ajuste a constante. Também precisa do `mod_rewrite` ativo.
4. As pastas `media/avatars`, `media/covers` e `media/uploads` precisam existir e aceitar escrita. Elas já vêm com algumas imagens de teste.

### Laravel
PHP 8.2+ e Composer. Em cada pasta (`inicio` ou `crud`):

```bash
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite   # o .env.example usa SQLite
php artisan migrate
php artisan serve                # http://127.0.0.1:8000
```

## Correções feitas (30/11/2026)

Pontos encontrados na leitura do código. A coluna **Status** mostra o que já foi corrigido:

| Onde | Problema | Status |
|---|---|---|
| MVC `UserHandler::checkLogin` | Se o token da sessão não existe mais no banco (por exemplo, depois de logar em outro navegador, o que troca o token), `->one()` retorna `null`, e `count(null)` dá **erro fatal no PHP 8** | ✅ trocado por `if($data)` |
| MVC `AjaxController::upload` | Arquivo com tipo não suportado não devolvia mensagem de erro | ✅ devolve `Arquivo não suportado (jpg ou png)`, como no OO |
| Ambos | Nomes, cidade, trabalho, e-mail, posts, comentários e o termo de busca eram impressos sem escape, o que abria brecha para **XSS** (alguém posta `<script>`) | ✅ `htmlspecialchars()` nas views e nas respostas JSON de comentário, que o JS insere com `innerHTML`. No MVC, `city`/`work` usam `?? ''` porque podem vir `NULL` |
| Ambos | Token de login com `md5(time().rand())` é previsível | ✅ `bin2hex(random_bytes(16))`, que tem os mesmos 32 caracteres e cabe na coluna `token` |
| Ambos | Tipo da imagem conferido por `$_FILES['type']`, que é informado pelo navegador | ✅ o tipo agora vem de `getimagesize()`, lido do próprio arquivo |
| MVC | `src/models/Test.php` sobrou do esqueleto | ✅ removido |
| MVC `README.md` | Continha só "Projetos de estudo" | ✅ aponta para este README |
| MVC `_MODELO/config_banco.txt` | Faltava a coluna `id_user` em `Posts` | ✅ incluída |
| Laravel `inicio` `routes/web.php` | Importava `Exercicio2Controller`, que não existe | ✅ `use` removido |
| Laravel `inicio` `SiteController` | `'<b style="color: red">Negrito</b'` sem o `>` final | ✅ `</b>` (a variável `$data`, não usada, ficou como material de estudo) |
| Ambos | Excluir post, seguir e curtir são feitos por `GET` (vulnerável a CSRF) | ⏳ **pendente.** Exige trocar links por formulários `POST` com token CSRF, o que muda o desenho das telas |
| OO `config.php` | `$base` com IP fixo (`211.0.77.222`) | ⏳ **pendente.** Depende de onde você vai rodar; para uso local, troque por `http://localhost/...` |
| Laravel `crud` | Criar registro via `GET` | ⏳ fica para quando o CRUD avançar (formulário + `POST`) |
