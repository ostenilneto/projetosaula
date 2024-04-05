<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Bem vindo</title>
</head>
<body>
    {{-- <h1>Bem vindo, {{$nome}} !!</h1>
    {{-- {{$sobrenome}} <h2>Idade: {{$idade}} anos!!</h2>
    <h2>Data de nascimento: {{$dt_nasc}}.</h2> --}}
    {{-- <h2>1+1 é: {{2+5}}.</h2>
    <p> Código HTML: {!! $html !!} </p> --}}

    {{-- IF - Condicionais --}}
    {{-- <h3>{{$nome == 'Ostenil' ? 'Sim':'Não'}}</h3>
    @if ($nome == 'Ostenil')
        <h3>É OSTENIL</h3>
    @elseif ($nome == 'Osteniu')
        <h3>NÃO É OSTENIU</h3>
    @else
        <h3>Nenhum dos 2</h3>
    @endif --}}

    {{-- FOR - LAÇOS DE REPETIÇÃO --}}
    @for($i=1;$i<=3;$i++) 
        <p>O valor de I é: {{$i}}</p>
    @endfor
    @for($i=0;$i<count($ingredientes);$i++) 
        <p>{{$ingredientes[$i]}}</p>
    @endfor
    @foreach ( $ingredientes as $ing) {{-- FOREACH --}}
        <p>{{$ing}} - 
            {{-- Criação de Botôes usando componentes Blade --}}
            @component('components.botao') 
                @slot('href') 
                    https://ostenilneto.com.br
                @endslot
                @slot('cor') 
                    gray
                @endslot
                Editar
            @endcomponent
            @component('components.botao') 
                @slot('href') 
                    https://distrive.com.br
                @endslot
                @slot('cor') 
                    red
                @endslot    
                Deletar
            @endcomponent
        </p>
    @endforeach


</body>
</html>