# Soundscape: Setup (Laravel React starter kit + PostgreSQL)

```bash
# 1. New project with the official React starter kit (choose: React, Laravel built-in auth, Pest/PHPUnit)
composer global require laravel/installer
laravel new soundscape        # pick "React" starter kit
cd soundscape

# 2. PostgreSQL
createdb soundscape
# .env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=soundscape
DB_USERNAME=postgres
DB_PASSWORD=your_password
SESSION_DRIVER=database
CACHE_STORE=database          # or file; used for the Deezer cache

# 3. Frontend extras (Tailwind + shadcn/ui already ship with the kit)
npm install framer-motion

# 4. Copy the files from this folder into the project (same paths), then:
php artisan migrate
php artisan music:warm        # run ONCE while online: fills cache + offline fallback files
composer run dev              # or: php artisan serve + npm run dev
```

## Where each file goes
| File | Purpose |
|---|---|
| config/music.php | API URL, cache TTLs, story chapters |
| app/Services/DeezerService.php | HTTP client, cache, stale + file fallback |
| database/migrations/..._create_favorites_table.php | user content schema |
| app/Models/Favorite.php, app/Policies/FavoritePolicy.php | model + ownership rules |
| app/Http/Controllers/StoryController.php | public narrative page + JSON tracks |
| app/Http/Controllers/FavoriteController.php | full CRUD (auth only) |
| app/Console/Commands/WarmMusicCache.php | pre-demo backup data |
| routes/web.php (snippet) | add to existing routes |

Also add to `app/Models/User.php`:
```php
public function favorites() { return $this->hasMany(\App\Models\Favorite::class); }
```
