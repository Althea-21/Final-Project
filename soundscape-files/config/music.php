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
        [
            'slug'  => 'roots',
            'title' => 'Chapter I: The Roots',
            'intro' => 'Before charts and streams, there were porches, juke joints and dance halls. Blues, jazz, folk and country planted every seed that followed.',
            'genres' => [
                ['id' => 153, 'name' => 'Blues'],
                ['id' => 129, 'name' => 'Jazz'],
                ['id' => 466, 'name' => 'Folk'],
                ['id' => 84,  'name' => 'Country'],
            ],
        ],
        [
            'slug'  => 'rebellion',
            'title' => 'Chapter II: Rock, Soul & Rebellion',
            'intro' => 'Amplifiers got louder and the groove got deeper. Rock, soul, reggae and metal gave a generation its voice.',
            'genres' => [
                ['id' => 152, 'name' => 'Rock'],
                ['id' => 169, 'name' => 'Soul & Funk'],
                ['id' => 144, 'name' => 'Reggae'],
                ['id' => 464, 'name' => 'Metal'],
            ],
        ],
        [
            'slug'  => 'electric',
            'title' => 'Chapter III: The Electric Age',
            'intro' => 'Synthesizers and samplers turned machines into instruments, and the dance floor became the new stage.',
            'genres' => [
                ['id' => 106, 'name' => 'Electro'],
                ['id' => 113, 'name' => 'Dance'],
                ['id' => 165, 'name' => 'R&B'],
            ],
        ],
        [
            'slug'  => 'now',
            'title' => 'Chapter IV: The Sound of Now',
            'intro' => 'Genres blur, borders vanish and a bedroom producer can top the world. This is what is playing today.',
            'genres' => [
                ['id' => 132, 'name' => 'Pop'],
                ['id' => 116, 'name' => 'Rap/Hip Hop'],
                ['id' => 197, 'name' => 'Latin Music'],
                ['id' => 16,  'name' => 'Asian Music'],
            ],
        ],
    ],
];
