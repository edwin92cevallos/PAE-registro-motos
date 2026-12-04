<?php

use App\Http\Controllers\MotoController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/motos', [MotoController::class, 'index']);
Route::post('/motos', [MotoController::class, 'store']);
Route::put('/motos/{moto}', [MotoController::class, 'update']);
Route::delete('/motos/{moto}', [MotoController::class, 'destroy']);