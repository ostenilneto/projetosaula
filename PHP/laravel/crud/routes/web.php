<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;

// Página principal: manda direto para a lista de posts
Route::get('/', function () {
    return redirect()->route('posts.index');
});

// READ - lista de posts. O ->name() dá um apelido à rota: nas views usamos route('posts.index')
Route::get('/posts', [PostController::class, 'index'])->name('posts.index');

// CREATE (versão das aulas, ainda via GET e com dados fixos - vira formulário numa próxima etapa)
// Precisa vir ANTES de /posts/{post}: senão o Laravel entende "create" como o id de um post
Route::get('/posts/create', [PostController::class, 'create']);

// READ - um post só. {post} é o parâmetro; como o método recebe "Post $post",
// o Laravel busca o post pelo id sozinho (route model binding) e dá 404 se não existir
Route::get('/posts/{post}', [PostController::class, 'show'])->name('posts.show');
