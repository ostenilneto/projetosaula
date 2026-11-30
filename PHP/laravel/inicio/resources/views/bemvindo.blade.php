<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Exercício 1</title>
</head>
<body>
    <div style="display:flex; flex-direction:row"> 
        @foreach ( $pessoas as $p) {{-- FOREACH --}}
            {{-- @component('components.ex1') 
                @slot('image') 
                    {{$p['image']}}
                @endslot
                @slot('name') 
                    {{$p['nome']}}
                @endslot
                @slot('age') 
                    {{$p['idade']}}
                @endslot
                @slot('birth') 
                    {{$p['birth']}}
                @endslot
            @endcomponent --}}
            @include('components.ex1', $p)            
        @endforeach
    </div>
</body>
</html>