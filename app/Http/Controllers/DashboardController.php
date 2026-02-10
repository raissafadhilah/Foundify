<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'posts'    => Post::count(),
            'likes'    => 0, 
            'comments' => 0, 
            'recent'   => Post::with('user:id,username')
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
    }
}
