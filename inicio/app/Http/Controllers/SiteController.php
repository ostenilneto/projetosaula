<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SiteController extends Controller
{
    //
    public function index ( ) {
        // Aqui eu poderia criar uma lógica ...
        // Verificar se um usuário existe
        // Buscar dados de um usuário, etc ...
        // $nome = 'Ostenil Neto';
        // return 'Hello Word from controller: '.$nome;
        return view('welcome');
    }

    public function exit ( ) {
        return view('sair');
    }

}
