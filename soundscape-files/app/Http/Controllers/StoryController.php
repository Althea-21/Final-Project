<?php

namespace App\Http\Controllers;

use App\Services\DeezerService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(Request $request, DeezerService $deezer): Response
    {
        return Inertia::render('story', [
            'chapters' => config('music.chapters'),
            // Deferred: the page shell renders instantly, artist data streams in after.
            'artists' => Inertia::defer(fn () => $deezer->artistsByChapter(), 'story'),
            'favoriteIds' => $request->user()
                ? $request->user()->favorites()->pluck('deezer_artist_id')
                : [],
        ]);
    }

    // Lazy-loaded when a card is opened (30 s previews).
    public function tracks(int $artist, DeezerService $deezer): JsonResponse
    {
        return response()->json($deezer->topTracks($artist));
    }
}
