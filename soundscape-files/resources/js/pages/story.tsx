import ArtistCard from '@/components/music/artist-card';
import SoundscapeShell from '@/components/music/soundscape-shell';
import TrackList from '@/components/music/track-list';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { body, chapterTheme, display } from '@/lib/theme';
import type { Artist, ArtistsByChapter, Chapter, SharedProps } from '@/types/music';
import { Deferred, Head, router, usePage } from '@inertiajs/react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
    chapters: Chapter[];
    artists?: ArtistsByChapter; // deferred
    favoriteIds: number[];
}

interface Selected {
    artist: Artist;
    genre: string;
    slug: string;
}

function Equalizer() {
    const reduce = useReducedMotion();
    return (
        <div className="flex h-14 items-end gap-1.5" aria-hidden>
            {[0.5, 0.9, 0.6, 1, 0.7, 0.85, 0.45].map((h, i) => (
                <motion.span
                    key={i}
                    className="w-2 rounded-full bg-gradient-to-t from-fuchsia-600 to-amber-300"
                    style={{ height: '100%', originY: 1 }}
                    animate={reduce ? { scaleY: h } : { scaleY: [h, 0.2, 1, h] }}
                    transition={{ duration: 1.4 + i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
                />
            ))}
        </div>
    );
}

function GridSkeleton() {
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-white/5" />
            ))}
        </div>
    );
}

function Genres({
    slug,
    favoriteIds,
    onOpen,
    onFavorite,
}: {
    slug: string;
    favoriteIds: number[];
    onOpen: (s: Selected) => void;
    onFavorite: (s: Selected) => void;
}) {
    const { artists } = usePage<{ artists?: ArtistsByChapter }>().props;
    const blocks = artists?.[slug] ?? [];

    return (
        <div className="space-y-12">
            {blocks.map((block) => (
                <div key={block.genre_id}>
                    <h3 className="mb-4 text-lg font-bold tracking-tight">{block.genre}</h3>
                    {block.artists.length === 0 ? (
                        <div className="flex items-center justify-between rounded-2xl border border-dashed border-white/15 p-5 text-sm text-stone-400">
                            Signal lost: couldn't load {block.genre} right now.
                            <button onClick={() => router.reload({ only: ['artists'] })} className="rounded-full bg-white/10 px-3 py-1 text-stone-100 hover:bg-white/20">
                                Retry
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                            {block.artists.map((a) => {
                                const sel = { artist: a, genre: block.genre, slug };
                                return (
                                    <ArtistCard
                                        key={a.id}
                                        artist={a}
                                        slug={slug}
                                        favorited={favoriteIds.includes(a.id)}
                                        onOpen={() => onOpen(sel)}
                                        onFavorite={() => onFavorite(sel)}
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function Story({ chapters, favoriteIds }: Props) {
    const { auth } = usePage<SharedProps>().props;
    const [selected, setSelected] = useState<Selected | null>(null);
    const [active, setActive] = useState(chapters[0]?.slug);

    // Highlight the chapter currently in view in the side navigation.
    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-40% 0px -50% 0px' },
        );
        chapters.forEach((c) => {
            const el = document.getElementById(c.slug);
            if (el) obs.observe(el);
        });
        return () => obs.disconnect();
    }, [chapters]);

    const addFavorite = ({ artist, genre }: Selected) => {
        if (!auth.user) return router.visit('/login');
        if (favoriteIds.includes(artist.id)) return router.visit('/favorites');
        router.post(
            '/favorites',
            { deezer_artist_id: artist.id, artist_name: artist.name, artist_picture: artist.picture, genre },
            { preserveScroll: true, preserveState: true, only: ['favoriteIds', 'flash'] },
        );
    };

    const sel = selected ? chapterTheme[selected.slug] : null;

    return (
        <SoundscapeShell>
            <Head title="Soundscape: A Journey Through the Sound of Music" />

            {/* Introduction */}
            <section className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pt-32">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,70,239,0.18),transparent_60%)]" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative mx-auto max-w-3xl text-center"
                >
                    <div className="mb-8 flex justify-center"><Equalizer /></div>
                    <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl" style={display}>
                        A journey through the <span className="text-fuchsia-400">sound</span> of music
                    </h1>
                    <p className="mx-auto mt-6 max-w-xl text-lg text-stone-300" style={body}>
                        Every genre grew out of another. Follow four chapters from the earliest blues to the music on your phone today,
                        press play on the artists who shaped each one, and keep your favorites with notes of your own.
                    </p>
                    <a href={`#${chapters[0]?.slug}`} className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm hover:bg-white/10">
                        Begin the journey <ChevronDown className="size-4 animate-bounce" />
                    </a>
                </motion.div>
            </section>

            {/* Chapter progress (desktop) */}
            <nav aria-label="Chapters" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
                {chapters.map((c) => (
                    <a
                        key={c.slug}
                        href={`#${c.slug}`}
                        title={c.title}
                        className={`grid size-9 place-items-center rounded-full border text-xs font-bold transition ${
                            active === c.slug ? 'border-white bg-white text-stone-950' : 'border-white/20 text-stone-400 hover:border-white/60'
                        }`}
                    >
                        {chapterTheme[c.slug].numeral}
                    </a>
                ))}
            </nav>

            {/* Chapters */}
            {chapters.map((c, i) => {
                const t = chapterTheme[c.slug];
                const next = chapters[i + 1];
                return (
                    <motion.section
                        key={c.slug}
                        id={c.slug}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.7 }}
                        className={`scroll-mt-14 bg-gradient-to-b ${t.gradient} px-4 py-20 sm:px-6`}
                    >
                        <div className="mx-auto max-w-7xl">
                            <p className={`mb-2 text-sm font-bold uppercase tracking-[0.25em] ${t.accent}`}>Chapter {t.numeral}</p>
                            <h2 className="text-4xl font-extrabold sm:text-5xl" style={display}>
                                {c.title.replace(/^Chapter [IV]+: /, '')}
                            </h2>
                            <p className="mb-12 mt-4 max-w-2xl text-lg text-stone-300">{c.intro}</p>

                            <Deferred data="artists" fallback={<GridSkeleton />}>
                                <Genres slug={c.slug} favoriteIds={favoriteIds} onOpen={setSelected} onFavorite={addFavorite} />
                            </Deferred>

                            {next && (
                                <motion.a
                                    href={`#${next.slug}`}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="mx-auto mt-20 block max-w-md text-center text-stone-400 hover:text-stone-100"
                                >
                                    <span className="italic">{t.bridge}</span>
                                    <span className={`mt-2 flex items-center justify-center gap-1 text-sm font-bold ${chapterTheme[next.slug].accent}`}>
                                        Continue to Chapter {chapterTheme[next.slug].numeral} <ChevronDown className="size-4" />
                                    </span>
                                </motion.a>
                            )}
                        </div>
                    </motion.section>
                );
            })}

            <footer className="border-t border-white/10 px-4 py-10 text-center text-sm text-stone-500">
                Music data and previews from the Deezer API. Final project for IT 110 - Web Systems and Technologies.
            </footer>

            {/* Artist dialog */}
            <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
                <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-stone-950 text-stone-100 sm:max-w-lg">
                    {selected && sel && (
                        <>
                            <div className="flex items-center gap-4">
                                {selected.artist.picture && (
                                    <img src={selected.artist.picture} alt="" className="size-20 rounded-2xl object-cover" />
                                )}
                                <div className="min-w-0">
                                    <DialogTitle className="truncate text-2xl" style={display}>{selected.artist.name}</DialogTitle>
                                    <DialogDescription asChild>
                                        <span className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-xs ${sel.badge}`}>{selected.genre}</span>
                                    </DialogDescription>
                                </div>
                            </div>
                            <h4 className="mt-2 text-sm font-bold uppercase tracking-widest text-stone-400">Top tracks (30s previews)</h4>
                            <TrackList artistId={selected.artist.id} buttonClass={sel.button} />
                            <button
                                onClick={() => addFavorite(selected)}
                                className={`mt-2 flex items-center justify-center gap-2 rounded-full py-2.5 font-medium ${sel.button}`}
                            >
                                <Heart className={`size-4 ${favoriteIds.includes(selected.artist.id) ? 'fill-current' : ''}`} />
                                {favoriteIds.includes(selected.artist.id) ? 'In your favorites' : auth.user ? 'Add to favorites' : 'Log in to favorite'}
                            </button>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </SoundscapeShell>
    );
}
