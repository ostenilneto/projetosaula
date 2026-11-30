@extends('layouts.app')

{{-- o título da aba do navegador é o título do post --}}
@section('title', $post->title)

@section('content')
    <a href="{{ route('posts.index') }}" class="voltar">&larr; Voltar para a lista</a>

    <h1>{{ $post->title }}</h1>

    <p class="meta">
        Por <strong>{{ $post->author }}</strong>
        em {{ $post->created_at->format('d/m/Y \à\s H:i') }}
        {{-- só mostra "atualizado" se o post foi editado depois de criado --}}
        @if ($post->updated_at->ne($post->created_at))
            &middot; atualizado {{ $post->updated_at->diffForHumans() }}
        @endif
    </p>

    {{-- nl2br transforma as quebras de linha do texto em <br>; o e() escapa o HTML antes,
         por isso dá para usar {!! !!} aqui com segurança --}}
    <div class="conteudo">{!! nl2br(e($post->content)) !!}</div>
@endsection
