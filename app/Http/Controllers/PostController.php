<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with([
                'user:id,username,avatar',
                'comments.user:id,username,avatar'
            ])
            ->withCount(['likes', 'comments'])
            ->latest()
            ->get()
            ->map(function ($post) {
                $post->image = $post->image
                    ? asset('storage/' . $post->image)
                    : null;
                return $post;
            });

        return response()->json($posts);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'        => 'required|string|max:255',
            'description'  => 'required|string',
            'location'     => 'required|string|max:255',
            'status'       => 'required|in:lost,found',
            'is_returned'  => 'nullable|boolean',
            'image'        => 'nullable|image|max:5120',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('posts', 'public');
        }

        $post = Post::create([
            'user_id'     => $request->user()->id,
            'title'       => $request->title,
            'description' => $request->description,
            'location'    => $request->location,
            'status'      => $request->status,
            'is_returned' => $request->is_returned ?? false,
            'image'       => $imagePath,
        ]);

        return response()->json([
            'message' => 'Post berhasil dibuat',
            'post'    => $post->load('user:id,username,avatar')
        ]);
    }

    public function update(Request $request, Post $post)
    {
        if ($post->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'title'        => 'required|string|max:255',
            'description'  => 'required|string',
            'location'     => 'required|string|max:255',
            'status'       => 'required|in:lost,found',
            'is_returned'  => 'nullable|boolean',
            'image'        => 'nullable|image|max:5120',
        ]);

        if ($request->hasFile('image')) {
            $post->image = $request->file('image')->store('posts', 'public');
        }

        $post->update($request->only(
            'title',
            'description',
            'location',
            'status',
            'is_returned'
        ));

        return response()->json([
            'message' => 'Post berhasil diupdate',
            'post' => $post
        ]);
    }

    public function destroy(Request $request, Post $post)
    {
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'message' => 'Unauthenticated'
            ], 401);
        }

        if ($post->user_id !== $user->id) {
            return response()->json([
                'message' => 'Tidak diizinkan menghapus post ini'
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post berhasil dihapus'
        ]);
    }

    public function show(Post $post)
    {
        return $post->load('user:id,username,avatar');
    }   

}
