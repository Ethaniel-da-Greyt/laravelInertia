<?php

use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     sleep(1);
//     return inertia('Home', ['user' => ['name' => 'Jose Marie Chan', 'position' => 'Guest', 'age' => '10']]);
// });

Route::get('/', [PostController::class, 'index']);

Route::resource('posts', PostController::class)->except('index');
