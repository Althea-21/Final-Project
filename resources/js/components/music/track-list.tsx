import type { Track } from '@/types/music';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function TrackList({ artistId, buttonClass }: { artistId: number; buttonClass: string }) {
    const [tracks, setTracks] = useState<Track[] | null>(null);
    const [error, setError] = useState(false);
    const [playing, setPlaying] = useState<number | null>(null);
    const audio = useRef<HTMLAudioElement | null>(null);

    // Lazy load: tracks are fetched only when the dialog opens.
    useEffect(() => {
        const ctrl = new AbortController();
        setTracks(null);
        setError(false);
        fetch(`/artists/${artistId}/tracks`, { signal: ctrl.signal, headers: { Accept: 'application/json' } })
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then(setTracks)
            .catch((e) => e?.name !== 'AbortError' && setError(true));
        return () => {
            ctrl.abort();
            audio.current?.pause();
        };
    }, [artistId]);

    const toggle = (t: Track) => {
        if (!t.preview) return;
        if (playing === t.id) {
            audio.current?.pause();
            setPlaying(null);
            return;
        }
        audio.current?.pause();
        audio.current = new Audio(t.preview);
        audio.current.onended = () => setPlaying(null);
        audio.current.play().catch(() => setPlaying(null));
        setPlaying(t.id);
    };

    if (error) return <p className="text-sm text-stone-400">Couldn't load tracks right now. Try again in a moment.</p>;
    if (!tracks) return <div className="h-40 animate-pulse rounded-xl bg-white/5" aria-label="Loading tracks" />;
    if (tracks.length === 0) return <p className="text-sm text-stone-400">No previews available for this artist.</p>;

    return (
        <ul className="space-y-2">
            {tracks.map((t) => (
                <li key={t.id} className="flex items-center gap-3 rounded-xl bg-white/5 p-2 pr-3">
                    {t.cover ? (
                        <img src={t.cover} alt="" loading="lazy" className="size-12 rounded-lg object-cover" />
                    ) : (
                        <div className="size-12 rounded-lg bg-white/10" />
                    )}
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{t.title}</p>
                        <p className="truncate text-xs text-stone-400">{t.album}</p>
                    </div>
                    <button
                        onClick={() => toggle(t)}
                        disabled={!t.preview}
                        aria-label={playing === t.id ? `Pause ${t.title}` : `Play preview of ${t.title}`}
                        className={`grid size-9 place-items-center rounded-full disabled:opacity-30 ${buttonClass}`}
                    >
                        {playing === t.id ? <Pause className="size-4" /> : <Play className="size-4" />}
                    </button>
                </li>
            ))}
        </ul>
    );
}
