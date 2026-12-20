<?php

namespace App\Console\Commands;

use App\Services\DeezerService;
use Illuminate\Console\Command;

class WarmMusicCache extends Command
{
    protected $signature = 'music:warm';
    protected $description = 'Fetch every story API call once, filling the cache and offline fallback files';

    public function handle(DeezerService $deezer): int
    {
        $count = 0;
        foreach ($deezer->artistsByChapter() as $genres) {
            foreach ($genres as $genre) {
                foreach ($genre['artists'] as $artist) {
                    $deezer->topTracks($artist['id']);
                    $count++;
                }
            }
        }
        $this->info("Warmed {$count} artists. Fallback files saved in storage/app/fallback.");

        return self::SUCCESS;
    }
}
