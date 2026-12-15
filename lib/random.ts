export type Rand = () => number;

export const pick = <T>(arr: readonly T[], rand: Rand = Math.random): T =>
    arr[Math.floor(rand() * arr.length)];

/**
 * Seeded random number generator. The first list of names is built from a fixed seed so the
 * server-rendered HTML and the browser agree (no hydration mismatch, and the page can be prerendered).
 */
export const mulberry32 = (seed: number): Rand => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Stable numeric seed from a string, so each generator page starts with its own names. */
export const hashString = (s: string): number => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
};
