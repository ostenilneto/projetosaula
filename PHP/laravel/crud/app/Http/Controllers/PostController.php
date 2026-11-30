<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;

class PostController extends Controller
{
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
