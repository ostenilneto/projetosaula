<?php

use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'index']);
// Route::get('/sair', [SiteController::class, 'exit']);
// Route::get('/usuarios/{qnt}', [SiteController::class, 'users']);

// Route::get('/', function () {    
//     return 'Ainda estou no router';
//     //return view('welcome');
// });
