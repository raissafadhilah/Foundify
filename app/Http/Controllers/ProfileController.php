<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'username' => $user->username,
            'bio' => $user->bio,
            'avatar' => $user->avatar,
            'email' => $user->email,
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'username' => 'required|string|max:50',
            'bio' => 'nullable|string',
            'avatar' => 'nullable|image|max:2048',
        ]);

        $user->username = $request->username;
        $user->bio = $request->bio;

        if ($request->hasFile('avatar')) {
            $path = $request->file('avatar')->store('avatars', 'public');
            $user->avatar = $path;
        }

        $user->save();

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }
}
