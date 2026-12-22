<?php

return [
    'base_url' => 'https://api.deezer.com',

    // Why: Deezer genre/artist rankings change about daily, so 6h keeps data fresh
    // while staying far below Deezer's rate limit (~50 requests / 5 s).
    // Artist profiles rarely change, so 24h.
    'cache_ttl' => [
        'default'       => 21600,
        'genre-artists' => 21600,
        'artist-top'    => 21600,
        'artist'        => 86400,
    ],

    // Story order: from the roots of popular music to today's sound.
    // Verify genre IDs anytime with: https://api.deezer.com/genre
    'chapters' => [
        ['slug' => 'roots', 'title' => 'Chapter I: The Roots',
         'intro' => 'Before charts and streams, there were porches, juke joints and dance halls.',
         'genres' => [
            ['id' => 153, 'name' => 'Blues', 'artists' => ['Robert Johnson', 'Bessie Smith', 'Muddy Waters', 'B.B. King']],
            ['id' => 129, 'name' => 'Jazz', 'artists' => ['Louis Armstrong', 'Duke Ellington', 'Billie Holiday', 'Miles Davis']],
            ['id' => 84, 'name' => 'Country & Folk', 'artists' => ['Hank Williams', 'Johnny Cash', 'Woody Guthrie', 'Bob Dylan']],
        ]],
        ['slug' => 'rebellion', 'title' => 'Chapter II: Rock, Soul & Rebellion',
         'intro' => 'Amplifiers got louder and the groove got deeper.',
         'genres' => [
            ['id' => 152, 'name' => 'Rock', 'artists' => ['Chuck Berry', 'Elvis Presley', 'The Beatles', 'Queen']],
            ['id' => 169, 'name' => 'Soul & Funk', 'artists' => ['Ray Charles', 'Aretha Franklin', 'James Brown', 'Stevie Wonder']],
            ['id' => 144, 'name' => 'Reggae', 'artists' => ['Bob Marley', 'Peter Tosh', 'Jimmy Cliff', 'Toots & The Maytals']],
        ]],
        ['slug' => 'electric', 'title' => 'Chapter III: The Electric Age',
         'intro' => 'Machines became instruments, and the dance floor became the stage.',
         'genres' => [
            ['id' => 106, 'name' => 'Electronic', 'artists' => ['Kraftwerk', 'Daft Punk', 'The Chemical Brothers', 'Depeche Mode']],
            ['id' => 113, 'name' => 'Disco & Pop', 'artists' => ['Donna Summer', 'Bee Gees', 'Michael Jackson', 'Madonna']],
        ]],
        ['slug' => 'now', 'title' => 'Chapter IV: The Sound of Now',
         'intro' => 'Genres blur, borders vanish and a bedroom can be a studio.',
         'genres' => [
            ['id' => 132, 'name' => 'Pop', 'artists' => ['Taylor Swift', 'Billie Eilish', 'The Weeknd', 'Bruno Mars']],
            ['id' => 116, 'name' => 'Hip Hop', 'artists' => ['Kendrick Lamar', 'Drake', 'Eminem', 'Travis Scott']],
            ['id' => 16, 'name' => 'Asian Wave', 'artists' => ['BTS', 'BINI', 'SB19', 'YOASOBI']],
        ]],
    ],
];
