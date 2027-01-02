<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCommentRequest;
use App\Http\Requests\UpdateCommentRequest;
use App\Models\Comment;
use App\Models\User;

class CommentController extends Controller
{

    public function store(StoreCommentRequest $request)
    {
        $validated = $request->validated();
        
        Comment::create([
            ...$validated,
            'user_id' => $request->user()->id, 
        ]);
        
        return redirect()->back();
    }

}
