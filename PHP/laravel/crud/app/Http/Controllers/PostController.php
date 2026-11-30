<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;

class PostController extends Controller
{
    // READ - lista todos os posts, do mais novo para o mais antigo
    public function index() {
        $posts = Post::orderBy('id', 'desc')->get(); // Eloquent: SELECT * FROM posts ORDER BY id DESC

        return view('posts.index', [   // 'posts.index' = resources/views/posts/index.blade.php
            'posts' => $posts
        ]);
    }

    // READ - mostra um post só
    // Route model binding: o nome do parâmetro na rota ({post}) é igual ao da variável ($post)
    // e o tipo é o Model (Post), então o Laravel faz o Post::findOrFail($id) sozinho
    public function show(Post $post) {
        return view('posts.show', [
            'post' => $post
        ]);
    }

    public function create(Request $request) {
        $new_post = [
            'title' => 'Meu Primeiro Post',
            'content' => 'Conteúdo Qualquer',
            'author' => 'Alessandro'
        ];

        // Forma mais convencional de criar um registro no banco.
        // $posts = new Post($new_post);
        // $posts->save();
        // dd($posts);

        $post = new Post();
        $post->title = 'Meu Segundo Post';
        $post->content = 'Conteúdo Qualquer';
        $post->author = 'Ostenil Neto';
        $post->save();
        dd($post);
    }
}
