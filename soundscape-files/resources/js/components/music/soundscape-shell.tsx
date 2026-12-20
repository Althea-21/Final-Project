import { body } from '@/lib/theme';
import type { SharedProps } from '@/types/music';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Heart, LogOut } from 'lucide-react';
import { type PropsWithChildren, useEffect, useState } from 'react';

export default function SoundscapeShell({ children }: PropsWithChildren) {
    const { auth, flash } = usePage<SharedProps>().props;
    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        if (!flash?.success) return;
        setToast(flash.success);
        const t = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(t);
    }, [flash]);

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 antialiased" style={body}>
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Space+Grotesk:wght@400;500;700&display=swap"
                />
            </Head>

            <header className="sticky top-0 z-40 border-b border-white/10 bg-stone-950/80 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
                    <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
                        <Disc3 className="size-5 text-fuchsia-400" /> Soundscape
                    </Link>
                    <nav className="flex items-center gap-2 text-sm sm:gap-4">
                        {auth.user ? (
                            <>
                                <Link href="/favorites" className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-white/10">
                                    <Heart className="size-4" /> <span className="hidden sm:inline">My favorites</span>
                                </Link>
                                <button
                                    onClick={() => router.post('/logout')}
                                    className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-stone-400 hover:bg-white/10 hover:text-stone-100"
                                >
                                    <LogOut className="size-4" /> <span className="hidden sm:inline">Log out</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="rounded-full px-3 py-1.5 hover:bg-white/10">Log in</Link>
                                <Link href="/register" className="rounded-full bg-white px-4 py-1.5 font-medium text-stone-950 hover:bg-stone-200">
                                    Join
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            {children}

            <AnimatePresence>
                {toast && (
                    <motion.div
                        role="status"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-medium text-stone-950 shadow-xl"
                    >
                        {toast}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
