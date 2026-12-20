import SoundscapeShell from '@/components/music/soundscape-shell';
import { display } from '@/lib/theme';
import type { Favorite } from '@/types/music';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Pencil, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';

function Stars({ value, onChange }: { value: number | null; onChange?: (n: number) => void }) {
    return (
        <div className="flex gap-0.5" role={onChange ? 'radiogroup' : undefined} aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
                <button
                    key={n}
                    type="button"
                    disabled={!onChange}
                    onClick={() => onChange?.(n)}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                    className="disabled:cursor-default"
                >
                    <Star className={`size-4 ${(value ?? 0) >= n ? 'fill-amber-400 text-amber-400' : 'text-stone-600'}`} />
                </button>
            ))}
        </div>
    );
}

function FavoriteCard({ fav }: { fav: Favorite }) {
    const [editing, setEditing] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const form = useForm({ note: fav.note ?? '', rating: fav.rating as number | null });

    const save = (e: React.FormEvent) => {
        e.preventDefault();
        form.put(`/favorites/${fav.id}`, { preserveScroll: true, onSuccess: () => setEditing(false) });
    };

    return (
        <motion.li
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="overflow-hidden rounded-2xl bg-stone-900 ring-1 ring-white/10"
        >
            {fav.status !== 'ok' && (
                <div
                    className={`flex items-start gap-2 px-4 py-2 text-xs ${
                        fav.status === 'missing' ? 'bg-red-500/15 text-red-300' : 'bg-amber-500/15 text-amber-300'
                    }`}
                >
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                    {fav.status === 'missing'
                        ? 'This artist is no longer on Deezer. Your saved note is kept.'
                        : "Couldn't check this artist right now; showing your saved copy."}
                </div>
            )}
            <div className="flex gap-4 p-4">
                {fav.artist_picture ? (
                    <img src={fav.artist_picture} alt="" loading="lazy" className="size-24 shrink-0 rounded-xl object-cover sm:size-28" />
                ) : (
                    <div className="size-24 shrink-0 rounded-xl bg-stone-800 sm:size-28" />
                )}
                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-xl font-bold" style={display}>{fav.artist_name}</h2>
                    {fav.genre && <p className="text-xs uppercase tracking-widest text-stone-400">{fav.genre}</p>}

                    {editing ? (
                        <form onSubmit={save} className="mt-3 space-y-3">
                            <Stars value={form.data.rating} onChange={(n) => form.setData('rating', n)} />
                            {form.errors.rating && <p className="text-xs text-red-400">{form.errors.rating}</p>}
                            <textarea
                                value={form.data.note}
                                onChange={(e) => form.setData('note', e.target.value)}
                                rows={3}
                                maxLength={500}
                                placeholder="Why does this artist matter to you?"
                                className="w-full rounded-xl border border-white/10 bg-stone-950 p-3 text-sm outline-none focus:border-fuchsia-400"
                            />
                            <div className="flex items-center justify-between text-xs text-stone-500">
                                <span className="text-red-400">{form.errors.note}</span>
                                <span>{form.data.note.length}/500</span>
                            </div>
                            <div className="flex gap-2">
                                <button disabled={form.processing} className="rounded-full bg-fuchsia-500 px-4 py-1.5 text-sm font-medium hover:bg-fuchsia-400 disabled:opacity-50">
                                    {form.processing ? 'Saving...' : 'Save'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        form.reset();
                                        form.clearErrors();
                                        setEditing(false);
                                    }}
                                    className="rounded-full px-4 py-1.5 text-sm hover:bg-white/10"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <div className="mt-2"><Stars value={fav.rating} /></div>
                            <p className="mt-2 text-sm text-stone-300">{fav.note || <span className="text-stone-500">No note yet.</span>}</p>
                            <div className="mt-3 flex gap-2 text-sm">
                                <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 hover:bg-white/20">
                                    <Pencil className="size-3.5" /> Edit
                                </button>
                                {confirming ? (
                                    <>
                                        <button
                                            onClick={() => router.delete(`/favorites/${fav.id}`, { preserveScroll: true })}
                                            className="rounded-full bg-red-500 px-3 py-1 font-medium hover:bg-red-400"
                                        >
                                            Confirm remove
                                        </button>
                                        <button onClick={() => setConfirming(false)} className="rounded-full px-3 py-1 hover:bg-white/10">Cancel</button>
                                    </>
                                ) : (
                                    <button onClick={() => setConfirming(true)} className="flex items-center gap-1.5 rounded-full px-3 py-1 text-stone-400 hover:bg-red-500/15 hover:text-red-300">
                                        <Trash2 className="size-3.5" /> Remove
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </motion.li>
    );
}

export default function FavoritesIndex({ favorites }: { favorites: Favorite[] }) {
    return (
        <SoundscapeShell>
            <Head title="My favorites" />
            <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <h1 className="text-4xl font-extrabold sm:text-5xl" style={display}>My favorites</h1>
                <p className="mb-8 mt-2 text-stone-400">Your personal playlist of artists, with your own ratings and notes.</p>

                {favorites.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center">
                        <p className="text-stone-300">Nothing here yet. Take the journey and tap the heart on an artist you love.</p>
                        <Link href="/" className="mt-4 inline-block rounded-full bg-white px-5 py-2 font-medium text-stone-950 hover:bg-stone-200">
                            Start the journey
                        </Link>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {favorites.map((f) => (
                                <FavoriteCard key={f.id} fav={f} />
                            ))}
                        </AnimatePresence>
                    </ul>
                )}
            </main>
        </SoundscapeShell>
    );
}
