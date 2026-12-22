# Soundscape: A Journey Through the Sound of Music

IT 110 - Web Systems and Technologies, Final Project
Group: DAL | Members: Bonotan, Lex | Toriser, Dhea | Tajora, Althea| Section: CSIJ1

Soundscape is a single-page application that tells the story of popular music in four chapters (Roots, Rock & Soul, The Electric Age, The Sound of Now) using the free [Deezer API](https://developers.deezer.com/api). Visitors can browse artists by genre and play 30-second previews. Signed-in users can keep a personal list of favorite artists with ratings and notes.

## Features

- Narrative page with an introduction, four ordered chapters, thematic colors and transitions
- Artist data fetched server-side with Laravel's HTTP client, cached, with an offline fallback
- Deferred loading (page shell first, data after) and lazy-loaded track previews
- Registration, login and logout (Laravel React starter kit)
- Full CRUD on favorites (artist, rating 1-5, note), restricted to the owner
- Handling for artists removed from the API, API outages and invalid input
- Responsive layout for phone, tablet and desktop; Inertia navigation without full page reloads

## Tech stack

Laravel, PostgreSQL, React + TypeScript, Inertia.js, Tailwind CSS, shadcn/ui, Framer Motion, lucide-react.

## Requirements

- PHP 8.2 or newer and Composer
- Node.js 20 or newer and npm
- PostgreSQL 14 or newer
- Internet access for the first run (see "Offline demo" below)

## Setup

```bash
git clone [repository link]
cd soundscape

composer install
npm install

cp .env.example .env
php artisan key:generate
```

Create the database and edit `.env`:

```bash
createdb soundscape
```

```
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=soundscape
DB_USERNAME=postgres
DB_PASSWORD=your_password

SESSION_DRIVER=database
CACHE_STORE=database
```

Then run:

```bash
php artisan migrate
php artisan music:warm     # caches all story data and saves offline fallback files
composer run dev           # starts Laravel and Vite together
```

Open http://localhost:8000 (or the address shown in the terminal).

If `composer run dev` is not available, run `php artisan serve` and `npm run dev` in two terminals.

## Offline demo

Run `php artisan music:warm` once while online. It saves every API response to `storage/app/fallback/`. If the internet or Deezer is unavailable later, the app serves those files instead. If you want them in version control, remove `storage/app/fallback` from `.gitignore`.

## Caching

| Data | Duration | Reason |
|---|---|---|
| Genre artist lists | 6 hours | Rankings change about daily; this limits requests |
| Artist top tracks | 6 hours | Same as above |
| Artist profile | 24 hours | Rarely changes |

Settings are in `config/music.php`.

## Main files

| Path | Purpose |
|---|---|
| `config/music.php` | API URL, cache durations, chapters and genres |
| `app/Services/DeezerService.php` | API client, caching, fallback |
| `app/Http/Controllers/StoryController.php` | Story page and track endpoint |
| `app/Http/Controllers/FavoriteController.php` | Favorites CRUD |
| `app/Policies/FavoritePolicy.php` | Owner-only update and delete |
| `app/Models/Favorite.php` | Favorites model |
| `app/Console/Commands/WarmMusicCache.php` | `music:warm` command |
| `resources/js/pages/story.tsx` | Narrative page |
| `resources/js/pages/favorites/index.tsx` | Favorites page |
| `resources/js/components/music/` | Shell, artist card, track list |

## Routes

| Method | URL | Auth | Purpose |
|---|---|---|---|
| GET | `/` | No | Story page |
| GET | `/artists/{id}/tracks` | No | Top tracks (JSON) |
| GET | `/favorites` | Yes | List own favorites |
| POST | `/favorites` | Yes | Add a favorite |
| PUT | `/favorites/{id}` | Yes, owner | Edit note and rating |
| DELETE | `/favorites/{id}` | Yes, owner | Remove a favorite |

## Troubleshooting

- **Blank artist sections:** the API may be unreachable and no fallback files exist yet. Connect to the internet and run `php artisan music:warm`.
- **Vite or manifest error:** run `npm run dev` (or `npm run build`).
- **Database connection refused:** check that PostgreSQL is running and that `.env` matches your credentials.
- **Genre shows no artists:** verify genre IDs in `config/music.php` against https://api.deezer.com/genre.

## Credits and disclosure

- Music data and previews: Deezer public API
- Authentication scaffolding and UI components: Laravel React starter kit, shadcn/ui
- Animation and icons: Framer Motion, lucide-react
- Fonts: Fraunces and Space Grotesk (Google Fonts)
- AI assistance: the initial backend, frontend and documentation drafts were generated with Claude (Anthropic) and then [reviewed and modified by the group: describe]. See the project report for the full disclosure.
