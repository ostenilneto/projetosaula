<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;

// READ - lista de posts. O ->name() dá um apelido à rota: nas views usamos route('posts.index')
Route::get('/posts', [PostController::class, 'index'])->name('posts.index');

// CREATE (versão das aulas, ainda via GET e com dados fixos - vira formulário numa próxima etapa)
Route::get('/posts/create', [PostController::class, 'create']);

Route::get('/', function () {
    return view('welcome');
});
