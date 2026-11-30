<?php

use App\Http\Controllers\SiteController;
use App\Http\Controllers\Exercicio1Controller;
use App\Http\Controllers\Exercicio2Controller;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'index']);
Route::get('/include', [SiteController::class, 'index2']);
Route::get('/components', [SiteController::class, 'components']);
Route::get('/layout', [SiteController::class, 'layout']);
Route::get('/layout2', [SiteController::class, 'layout2']);
Route::get('/sair', [SiteController::class, 'exit']);
Route::get('/usuarios/{qnt}', [SiteController::class, 'users']);
Route::get('/exercicio/1', [Exercicio1Controller::class, 'index']);
Route::get('/exercicio/2', [Exercicio1Controller::class, 'exercicio2']);


// Route::get('/', function () {    
//     return 'Ainda estou no router';
//     //return view('welcome');
// });
