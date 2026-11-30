@extends('layouts.app')

@section('title', 'Posts')

@section('content')
    <h1>Posts</h1>

    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Criado em</th>
            </tr>
        </thead>
        <tbody>
            {{-- @forelse = @foreach com um @empty para quando a lista está vazia --}}
            @forelse ($posts as $post)
                <tr>
                    <td>{{ $post->id }}</td>
                    {{-- route('posts.show', $post) monta a URL /posts/{id} a partir do objeto --}}
                    <td><a href="{{ route('posts.show', $post) }}">{{ $post->title }}</a></td>
                    <td>{{ $post->author }}</td>
                    {{-- created_at vem como objeto Carbon, então dá para formatar direto --}}
                    <td>{{ $post->created_at->format('d/m/Y H:i') }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="4" class="vazio">Nenhum post cadastrado.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
