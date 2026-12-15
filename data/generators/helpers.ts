import type { Parts } from "../types";

/** A list of whole names, used as-is (for real-world names, where joining syllables would create nonsense). */
export const list = (names: string[]): Parts => ({ prefixes: names, suffixes: [""] });

export const faqFree = (what = "names") => ({
    q: `Can I use these ${what} in my book or game?`,
    a: "Yes. Every name is generated at random and free to use in novels, campaigns, games and streams, without credit.",
});

export const faqDnd = (people: string) => ({
    q: `Do these ${people} names work for DnD 5e?`,
    a: `Yes. They follow the naming style ${people} usually have in fifth-edition settings, but they are original names, so they fit any homebrew world or published campaign.`,
});

export const faqRealNames = (people: string) => ({
    q: `Are these real ${people} names?`,
    a: `Yes. The first and last names come from lists of names that are genuinely used, combined at random. Any match with a real person is a coincidence.`,
});
