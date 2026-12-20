import { chapterTheme } from '@/lib/theme';
import type { Artist } from '@/types/music';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
    artist: Artist;
    slug: string;
    favorited: boolean;
    onOpen: () => void;
    onFavorite: () => void;
}

export default function ArtistCard({ artist, slug, favorited, onOpen, onFavorite }: Props) {
    const theme = chapterTheme[slug];

    return (
        <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="group relative">
            <button
                onClick={onOpen}
                className={`block w-full overflow-hidden rounded-2xl bg-stone-900 text-left ring-1 ring-white/10 transition hover:ring-2 ${theme.ring}`}
            >
                <div className="aspect-square overflow-hidden bg-stone-800">
                    {artist.picture && (
                        <img
                            src={artist.picture}
                            alt={artist.name}
                            loading="lazy"
                            className="size-full object-cover transition duration-500 group-hover:scale-105"
                        />
                    )}
                </div>
                <p className="truncate px-3 py-2.5 text-sm font-medium">{artist.name}</p>
            </button>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onFavorite();
                }}
                aria-label={favorited ? `${artist.name} is in your favorites` : `Add ${artist.name} to favorites`}
                className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-black/60 backdrop-blur transition hover:scale-110"
            >
                <Heart className={`size-4 ${favorited ? 'fill-fuchsia-500 text-fuchsia-500' : 'text-white'}`} />
            </button>
        </motion.div>
    );
}
