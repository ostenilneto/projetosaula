<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Exercício 1</title>
</head>
<body>
    <div style="
    display:flex;
    flex-direction:row;
    flex-wrap:wrap;
    justify-content:space-between;">
        @for($i=0;$i<55;$i++) 
            @component('components.ex2') 
                @slot('image') 
                    {{$url.$i}}
                @endslot
            @endcomponent
        @endfor
    </div>
</body>
</html>