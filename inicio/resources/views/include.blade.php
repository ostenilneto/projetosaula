<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Include</title>
</head>
<body>
    <h1>Teste Componente1</h1>
    {{-- @include('components.component', ['name' => 'Componente1']) --}}
    {{-- @include('components.component', ['html' => '<h1>Teste Componente1</h1>']) --}}
    @component('components.component')
        <h1>Teste Componente2</h1>
        <p> Um texto qualquer </p>

    @endcomponent
</body>
</html>