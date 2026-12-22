<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('favorites', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->unsignedBigInteger('deezer_artist_id');
            // Snapshot of API data: still displayable if the artist vanishes from Deezer.
            $table->string('artist_name');
            $table->string('artist_picture')->nullable();
            $table->string('genre')->nullable();
            // User-generated content
            $table->text('note')->nullable();
            $table->unsignedTinyInteger('rating')->nullable(); // 1-5
            $table->timestamps();

            $table->unique(['user_id', 'deezer_artist_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorites');
    }
};
