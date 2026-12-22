<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;



/**
 * Deezer public API client.
 * Lookup order: fresh cache -> live API -> offline fallback file -> empty result.
 * Every successful live call is also saved to storage/app/fallback so the demo
 * still works with no internet.
 */
class DeezerService
{
    private const MISSING = 800; // Deezer's "DataException" code (resource no longer exists)

    /** @return array<string, array<int, array{genre_id:int, genre:string, artists:array}>> */
    public function artistsByChapter(int $perGenre = 6): array
    {
        $out = [];
        foreach (config('music.chapters') as $chapter) {
            $out[$chapter['slug']] = collect($chapter['genres'])->map(fn ($g) => [
                'genre_id' => $g['id'],
                'genre'    => $g['name'],
                'artists'  => collect($g['artists'])->map(fn ($n) => $this->findArtist($n))->filter()->values()->all(),
            ])->all();
        }
        return $out;
    }

    public function genreArtists(int $genreId, int $limit = 6): array
    {
        try {
            $json = $this->get("genre/{$genreId}/artists", [], 'genre-artists');
        } catch (Throwable) {
            return [];
        }

        return collect($json['data'] ?? [])->take($limit)->map(fn ($a) => [
            'id'      => $a['id'],
            'name'    => $a['name'],
            'picture' => $a['picture_big'] ?? $a['picture_medium'] ?? null,
        ])->values()->all();
    }

    public function findArtist(string $name): ?array
    {
        usleep(120000); // stay under Deezer's rate limit
        try {
            $json = $this->get('search/artist', ['q' => $name, 'limit' => 5], 'artist');
        } catch (Throwable) {
            return null;
        }
        $results = collect($json['data'] ?? []);
        $a = $results->first(fn ($r) => strcasecmp($r['name'], $name) === 0) ?? $results->first();

        return $a ? ['id' => $a['id'], 'name' => $a['name'], 'picture' => $a['picture_big'] ?? null] : null;
    }

        public function topTracks(int $artistId, int $limit = 5): array
    {
        try {
            $json = $this->get("artist/{$artistId}/top", ['limit' => $limit], 'artist-top');
        } catch (Throwable) {
            return [];
        }

        return collect($json['data'] ?? [])->map(fn ($t) => [
            'id'       => $t['id'],
            'title'    => $t['title'],
            'preview'  => $t['preview'] ?? null,
            'duration' => $t['duration'] ?? null,
            'album'    => $t['album']['title'] ?? null,
            'cover'    => $t['album']['cover_medium'] ?? null,
        ])->values()->all();
    }

    /** 'ok' | 'missing' (removed from Deezer) | 'unknown' (API down, no fallback) */
    public function artistStatus(int $artistId): string
    {
        try {
            $json = $this->get("artist/{$artistId}", [], 'artist');
            return isset($json['_unavailable']) ? 'unknown' : 'ok';
        } catch (RuntimeException $e) {
            return $e->getCode() === self::MISSING ? 'missing' : 'unknown';
        } catch (Throwable) {
            return 'unknown';
        }
    }

    private function get(string $path, array $query, string $bucket): array
    {
        $ttl  = config("music.cache_ttl.{$bucket}", config('music.cache_ttl.default'));
        $hash = md5($path . json_encode($query));
        $key  = "deezer:{$hash}";
        $file = storage_path("app/fallback/{$hash}.json");

        if (($hit = Cache::get($key)) !== null) {
            return $hit;
        }

        try {
            $json = Http::baseUrl(config('music.base_url'))
                ->timeout(5)
                ->retry(2, 250)
                ->acceptJson()
                ->get($path, $query)
                ->throw()
                ->json();
        } catch (Throwable $e) {
            return $this->fallback($file, $path, $e);
        }

        if (isset($json['error'])) {
            $code = $json['error']['code'] ?? 0;
            if ($code === self::MISSING) {
                throw new RuntimeException('Resource missing', self::MISSING);
            }
            return $this->fallback($file, $path, new RuntimeException($json['error']['message'] ?? 'API error', $code));
        }

        Cache::put($key, $json, $ttl);
        File::ensureDirectoryExists(dirname($file));
        File::put($file, json_encode($json));

        return $json;
    }

    private function fallback(string $file, string $path, Throwable $e): array
    {
        Log::warning("Deezer request failed for {$path}: {$e->getMessage()}");

        if (File::exists($file)) {
            return json_decode(File::get($file), true) ?? ['data' => [], '_unavailable' => true];
        }

        return ['data' => [], '_unavailable' => true];
    }
}
