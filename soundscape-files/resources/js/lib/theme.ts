// Thematic styling: each chapter gets its own colour world and transition line.
export const display = { fontFamily: "'Fraunces', Georgia, serif" };
export const body = { fontFamily: "'Space Grotesk', system-ui, sans-serif" };

export const chapterTheme: Record<
    string,
    { numeral: string; accent: string; gradient: string; badge: string; ring: string; button: string; bridge: string }
> = {
    roots: {
        numeral: 'I',
        accent: 'text-amber-400',
        gradient: 'from-amber-950/70 via-stone-950 to-stone-950',
        badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
        ring: 'hover:ring-amber-400/60',
        button: 'bg-amber-500 text-stone-950 hover:bg-amber-400',
        bridge: 'From porch stoops to power chords, someone plugged in...',
    },
    rebellion: {
        numeral: 'II',
        accent: 'text-red-400',
        gradient: 'from-red-950/60 via-stone-950 to-stone-950',
        badge: 'border-red-500/30 bg-red-500/10 text-red-300',
        ring: 'hover:ring-red-400/60',
        button: 'bg-red-500 text-white hover:bg-red-400',
        bridge: 'Then the machines started to play along...',
    },
    electric: {
        numeral: 'III',
        accent: 'text-cyan-400',
        gradient: 'from-indigo-950/70 via-stone-950 to-stone-950',
        badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
        ring: 'hover:ring-cyan-400/60',
        button: 'bg-cyan-400 text-stone-950 hover:bg-cyan-300',
        bridge: 'All of it, blended, brings us to today...',
    },
    now: {
        numeral: 'IV',
        accent: 'text-fuchsia-400',
        gradient: 'from-fuchsia-950/60 via-stone-950 to-stone-950',
        badge: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300',
        ring: 'hover:ring-fuchsia-400/60',
        button: 'bg-fuchsia-500 text-white hover:bg-fuchsia-400',
        bridge: '',
    },
};
