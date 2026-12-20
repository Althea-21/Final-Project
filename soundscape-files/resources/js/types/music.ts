export interface Artist {
    id: number;
    name: string;
    picture: string | null;
}

export interface GenreBlock {
    genre_id: number;
    genre: string;
    artists: Artist[];
}

export interface Chapter {
    slug: string;
    title: string;
    intro: string;
    genres: { id: number; name: string }[];
}

export type ArtistsByChapter = Record<string, GenreBlock[]>;

export interface Track {
    id: number;
    title: string;
    preview: string | null;
    duration: number | null;
    album: string | null;
    cover: string | null;
}

export interface Favorite {
    id: number;
    deezer_artist_id: number;
    artist_name: string;
    artist_picture: string | null;
    genre: string | null;
    note: string | null;
    rating: number | null;
    status: 'ok' | 'missing' | 'unknown';
}

export interface SharedProps {
    auth: { user: { name: string } | null };
    flash?: { success?: string | null };
    [key: string]: unknown;
}
