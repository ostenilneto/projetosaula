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
    @component('components.component')
        <h1>Teste Componente2</h1>
        <p> Um texto qualquer </p>
    @endcomponent
    @includeIf('components.component3', ['name' => 'Componente1'])
    @includeWhen(True,'components.component2', ['html' => '<h1>Teste Componente3</h1>'])
    @includeUnless(False,'components.component2', ['html' => '<h1>Teste Componente4</h1>'])
    @includeFirst(
    ['components.component3','components.component2'], 
                    ['html' => '<h1>Teste Componente5</h1>']
                    )
    
</body>
</html>