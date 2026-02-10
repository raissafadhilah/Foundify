<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Post;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PostController;


Route::post('/login', [AuthController::class, 'login']);

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{post}', [PostController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/profile', [ProfileController::class, 'index']);
    Route::post('/profile', [ProfileController::class, 'update']);

    Route::post('/posts', [PostController::class, 'store']);
    Route::put('/posts/{post}', [PostController::class, 'update']);
    Route::delete('/posts/{post}', [PostController::class, 'destroy']);

    Route::get('/dashboard', function (Request $request) {
        return response()->json([
            'total_posts' => Post::count(),
            'likes' => 0,
            'comments' => 0,
            'recent_posts' => Post::with('user:id,username,avatar')
                ->latest()
                ->take(5)
                ->get()
                ->map(function ($post) {
                    $post->image = $post->image
                        ? asset('storage/' . $post->image)
                        : null;
                    return $post;
                }),
        ]);
    });
});
