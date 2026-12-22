<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Services\DeezerService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    // READ: only the signed-in user's records
    public function index(Request $request, DeezerService $deezer): Response
    {
        $favorites = $request->user()->favorites()->latest()->get()
            ->map(fn (Favorite $f) => [
                ...$f->only(['id', 'deezer_artist_id', 'artist_name', 'artist_picture', 'genre', 'note', 'rating']),
                // Data consistency: flag artists that no longer exist on Deezer
                'status' => $deezer->artistStatus($f->deezer_artist_id),
            ]);

        return Inertia::render('favorites/index', ['favorites' => $favorites]);
    }

    // CREATE
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'deezer_artist_id' => ['required', 'integer', 'min:1'],
            'artist_name'      => ['required', 'string', 'max:255'],
            'artist_picture'   => ['nullable', 'url', 'max:500'],
            'genre'            => ['nullable', 'string', 'max:100'],
            'note'             => ['nullable', 'string', 'max:500'],
            'rating'           => ['nullable', 'integer', 'between:1,5'],
        ]);

        $request->user()->favorites()->firstOrCreate(
            ['deezer_artist_id' => $data['deezer_artist_id']],
            $data,
        );

        return back()->with('success', 'Added to your favorites.');
    }

    // UPDATE: note and rating only
    public function update(Request $request, Favorite $favorite): RedirectResponse
    {
        Gate::authorize('update', $favorite);

        $favorite->update($request->validate([
            'note'   => ['nullable', 'string', 'max:500'],
            'rating' => ['nullable', 'integer', 'between:1,5'],
        ]));

        return back()->with('success', 'Favorite updated.');
    }

    // DELETE
    public function destroy(Favorite $favorite): RedirectResponse
    {
        Gate::authorize('delete', $favorite);
        $favorite->delete();

        return back()->with('success', 'Removed from favorites.');
    }
}
