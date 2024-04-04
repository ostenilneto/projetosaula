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
        // $sobrenome = 'Neto';
        // $idade = 35;
        // $dt_nasc = '28/08/1988';
        //$nome = 'Ostenil';

        // return 'Hello Word from controller: '.$nome;
        $data = [
            'apelido_nome' => 'Ostenil'// $nome
            // 'sobrenome' => $sobrenome,
            // 'idade' => $idade,
            // 'dt_nasc' => $dt_nasc
            ,'html' => '<b style="color: red">Negrito</b' 
        ];

        return view('welcome', $data);
        // mesma coisa que:
        // return view('welcome', [
        //     'apelido_nome' => $nome,
        //     'idade' => $idade
        // ]);
        
    }

    // public function exit ( ) {
    //     return view('sair');
    // }

    // public function users (Request $r ) {
    //     $data = [
    //         'quantidade'=> $r -> qnt
    //     ];
    //     return view('usuarios', $data);
    // }

}
