import type { Gender, GenderChoice, GeneratorConfig, Parts } from "@/data/types";
import { pick, type Rand } from "./random";

export type GeneratedName = { name: string; gender: Gender; slug: string; source: string };

/** How often an epithet ("the Grey") is added when a generator has them. */
const EPITHET_CHANCE = 0.3;

export const gendersOf = (cfg: GeneratorConfig): Gender[] =>
    (["male", "female", "neutral"] as const).filter((g) => cfg.names[g]);

const VOWEL = /[aeiouáéíóú]/i;
const leadingVowels = (s: string) => s.length - s.replace(/^[aeiouáéíóú]+/i, "").length;
const trailingVowels = (s: string) => s.length - s.replace(/[aeiouáéíóú]+$/i, "").length;

/** Joins two parts and smooths the seam so names don't look like typos. */
export function glue(a: string, b: string): string {
    // "Gall" + "lan" -> "Gallan", not "Galllan".
    if (a.length > 1 && b && a.slice(-2).toLowerCase() === (b[0] + b[0]).toLowerCase()) b = b.slice(1);
    // "Luna" + "a" -> "Luna", "Eli" + "iah" -> "Eliah", "Vae" + "elle" -> "Vaelle": no repeated vowel or
    // run of three vowels at the seam. Always keep at least one letter of the ending.
    while (
        b.length > 1 &&
        VOWEL.test(b[0]) &&
        (a.slice(-1).toLowerCase() === b[0].toLowerCase() || trailingVowels(a) + leadingVowels(b) >= 3)
    ) {
        b = b.slice(1);
    }
    // A one-vowel ending that would still repeat or pile up vowels is dropped: "Luna" + "a", "Vae" + "a".
    if (b.length === 1 && VOWEL.test(b) && (a.slice(-1).toLowerCase() === b.toLowerCase() || trailingVowels(a) >= 2)) return a;
    // Never three identical letters in a row: "Nys" + "ssa" -> "Nyssa".
    return (a + b).replace(/(\p{L})\1{2,}/giu, "$1$1");
}

const join = (p: Parts, rand: Rand) => {
    let a = pick(p.prefixes, rand);
    let b = pick(p.suffixes, rand);
    // Avoid echo names like "Hild" + "hild".
    for (let i = 0; i < 4 && b && a.toLowerCase() === b.toLowerCase(); i++) {
        a = pick(p.prefixes, rand);
        b = pick(p.suffixes, rand);
    }
    return glue(a, b);
};

/** Turns "god of storms" into "goddess of storms" for a female name, and the reverse, likewise lord/lady. */
function matchGender(epithet: string, gender: Gender): string {
    if (gender === "female") return epithet.replace(/^god\b/, "goddess").replace(/^lord\b/, "lady");
    if (gender === "male") return epithet.replace(/^goddess\b/, "god").replace(/^lady\b/, "lord");
    return epithet;
}

export function makeName(cfg: GeneratorConfig, choice: GenderChoice, rand: Rand): GeneratedName {
    const available = gendersOf(cfg);
    // A generator without the requested gender (e.g. dragons are "neutral" only) falls back to what it has.
    const gender: Gender =
        choice !== "random" && available.includes(choice) ? choice : pick(available, rand);

    let name = join(cfg.names[gender]!, rand);
    // Re-roll (a few times) when the result is a real name this generator promises to avoid.
    for (let i = 0; i < 8 && cfg.avoid?.some((a) => a.toLowerCase() === name.toLowerCase()); i++) {
        name = join(cfg.names[gender]!, rand);
    }
    const surnames = gender === "female" && cfg.femaleSurnames ? cfg.femaleSurnames : cfg.surnames;
    if (surnames) name += " " + join(surnames, rand);
    if (cfg.epithets?.length && rand() < EPITHET_CHANCE) {
        const e = matchGender(pick(cfg.epithets, rand), gender);
        // "Thornwalker", "the Grey", "of the Oak", "IV", “Nickname” follow a space; descriptions like "god of storms" follow a comma.
        name += /^(the |of |[A-Z“"])/.test(e) ? " " + e : ", " + e;
    }

    return { name, gender, slug: cfg.slug, source: cfg.name };
}

/** Builds `count` unique names. With several configs, each name comes from a randomly chosen one. */
export function generateNames(
    configs: GeneratorConfig[],
    choice: GenderChoice,
    count: number,
    rand: Rand,
): GeneratedName[] {
    const seen = new Set<string>();
    const out: GeneratedName[] = [];
    for (let tries = 0; out.length < count && tries < count * 40; tries++) {
        const item = makeName(pick(configs, rand), choice, rand);
        const first = item.name.split(" ")[0].toLowerCase();
        if (seen.has(item.name)) continue;
        if (configs.some((c) => c.slug === item.slug && c.avoid?.some((a) => a.toLowerCase() === first))) continue;
        seen.add(item.name);
        out.push(item);
    }
    return out;
}
