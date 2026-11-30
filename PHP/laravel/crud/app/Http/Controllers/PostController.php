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
