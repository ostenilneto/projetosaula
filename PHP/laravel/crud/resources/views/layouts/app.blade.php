<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'CRUD de Posts')</title>
    <style>
        * { box-sizing: border-box; }
        body { font-family: Arial, Helvetica, sans-serif; margin: 0; background: #f4f5f7; color: #222; }
        header { background: #1f2937; color: #fff; padding: 15px 30px; }
        header a { color: #fff; text-decoration: none; font-weight: bold; }
        main { max-width: 900px; margin: 30px auto; background: #fff; padding: 25px 30px; border-radius: 8px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 10px; border-bottom: 1px solid #e5e7eb; }
        th { background: #f9fafb; }
        .vazio { color: #6b7280; font-style: italic; }
        main a { color: #2563eb; }
        .voltar { display: inline-block; margin-bottom: 15px; text-decoration: none; }
        .meta { color: #6b7280; margin-top: -5px; }
        .conteudo { line-height: 1.6; margin-top: 20px; }
    </style>
</head>
<body>
    <header>
        <a href="{{ route('posts.index') }}">CRUD de Posts</a>
    </header>
    <main>
        @yield('content')
    </main>
</body>
</html>
