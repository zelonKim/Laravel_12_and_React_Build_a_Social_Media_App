<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;


class PostController extends Controller
{
    public function index(): Response {
        return Inertia::render('posts/index',[
            'posts' => Inertia::scroll(
                fn() => Post::with('user')
                    ->withCount('likes')
                    ->latest()
                    ->cursorPaginate(10)
            )
        ]); 
    }


    public function show(string $id): Response {
        $post = Post::with('user')->findOrFail($id);

        return Inertia::render('posts/show',[
            'post' => $post,
            'comments' => Inertia::scroll( 
                fn() => $post->comments()->with('user')->latest()->cursorPaginate(5)
            ),
            'comments_count' => Inertia::defer(fn() => $post->comments()->count()),
            'likes' => Inertia::defer(
                fn() => [
                    'count' => $post->likes()->count(),
                    'user_has_liked' => Auth::check() ? 
                        $post->likes()-> where('user_id', Auth::id())->exists() : false,
                    ]
            )
        ]);
    }


    public function create(): Response {
        return Inertia::render('posts/create');
    }


    
    public function store(Request $request): RedirectResponse {
        $validated = $request->validate([
            'title' => 'required|string|min:3|max:225',
            'body' => 'required|string|min:10|max:225',
        ]);

        Post::create([...$validated,
            'user_id' => $request->user()->id,
        ]);

        return redirect('/posts');
    }
}
