<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use App\Models\Like;


class LikeController extends Controller
{
    public function toggle(Post $post)
{
    $user = auth()->user();

    $like = Like::where('user_id', $user->id)
                ->where('post_id', $post->id)
                ->first();

    if ($like) {
        $like->delete();
        return response()->json(['message' => 'Unliked']);
    }

    Like::create([
        'user_id' => $user->id,
        'post_id' => $post->id
    ]);

    return response()->json(['message' => 'Liked']);
}
}
