<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $posts = Post::latest()->paginate(5);
        // Inertia::flash('toast', ['message' => 'Welcome', 'type' => 'success']);
        return inertia('Home', ['posts' => $posts]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia('Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'body' => 'required'
        ]);

        Post::create($data);

        return redirect('/')
            ->with('toast', [
                'message' => 'Post Created.',
                'type' => 'success'
            ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        return inertia('Show', ['post' => $post]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Post $post)
    {
        // $postID = Post::where('id', $post)->first();

        return inertia('Edit', ['post' => $post]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        $data = $request->validate([
            'body' => 'required'
        ]);

        if (!$post->update($data)) {
            return redirect()->back()->with('toast', [
                'message' => 'Failed to update post',
                'type' => 'error',
            ]);
        }

        return redirect('/')->with('toast', [
            'message' => 'Post Updated successfully.',
            'type' => 'success',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        $post->delete();

        return redirect('/')->with('toast', [
            'message' => 'Post Deleted Successfully.',
            'type' => 'success'
        ]);
    }
}
