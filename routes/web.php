<?php

use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\StoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [StoryController::class, 'index'])->name('home');
Route::get('/artists/{artist}/tracks', [StoryController::class, 'tracks'])->whereNumber('artist')->name('artists.tracks');

Route::middleware('auth')->group(function () {
    Route::resource('favorites', FavoriteController::class)->only(['index', 'store', 'update', 'destroy']);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
