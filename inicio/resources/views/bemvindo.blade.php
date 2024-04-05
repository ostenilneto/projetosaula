<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Exercício 1</title>
</head>
<body>
    @foreach ( $pessoas as $pessoa) {{-- FOREACH --}}
        @component('components.ex1') 
            @slot('image') 
                {{$pessoa['image']}}
            @endslot
            @slot('name') 
                {{$pessoa['nome']}}
            @endslot
            @slot('age') 
                {{$pessoa['idade']}}
            @endslot
            @slot('birthday') 
                {{$pessoa['birth']}}
            @endslot
        @endcomponent
    @endforeach
</body>
</html>