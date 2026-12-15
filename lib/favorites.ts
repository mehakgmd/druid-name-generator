import { useSyncExternalStore } from "react";

/** Saved names live in localStorage, shared by every generator page and kept in sync across tabs. */
export type Favorite = { name: string; slug: string; source: string };

const KEY = "dng:favorites";
const EMPTY: Favorite[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedValue: Favorite[] = EMPTY;

function read(): Favorite[] {
    let raw: string | null;
    try {
        raw = localStorage.getItem(KEY);
    } catch {
        return EMPTY;
    }
    // Return the same array while storage is unchanged, as useSyncExternalStore requires.
    if (raw === cachedRaw) return cachedValue;
    cachedRaw = raw;
    try {
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        cachedValue = Array.isArray(parsed) ? (parsed as Favorite[]) : EMPTY;
    } catch {
        cachedValue = EMPTY;
    }
    return cachedValue;
}

function write(list: Favorite[]) {
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
        // Storage full or blocked (private mode): saving is a nice-to-have, so fail quietly.
    }
    listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
    };
}

export const useFavorites = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function toggleFavorite(f: Favorite) {
    const list = read();
    write(list.some((x) => x.name === f.name) ? list.filter((x) => x.name !== f.name) : [f, ...list].slice(0, 200));
}

export const removeFavorite = (name: string) => write(read().filter((x) => x.name !== name));
export const clearFavorites = () => write([]);
