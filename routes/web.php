<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\CategoryController;


Route::get('/', function () {
    return Inertia::render('auth/login');
})->name('home');


Route::resource('categories', CategoryController::class);
Route::delete('/categories-delete-multiple', [CategoryController::class,'deleteMultiple'])->name('categories.deleteMultiple');


Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');



require __DIR__.'/settings.php';
