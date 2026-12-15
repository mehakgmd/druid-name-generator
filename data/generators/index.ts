import { categories } from "../categories";
import type { CategoryKey, Generator, GeneratorConfig } from "../types";
import { classes } from "./classes";
import { creatures } from "./creatures";
import { cultures } from "./cultures";
import { elves } from "./elves";
import { gods } from "./gods";
import { dnd } from "./dnd";
import { races } from "./races";
import { world } from "./world";
import { medieval } from "./medieval";
import { places } from "./places";

export const generators: Generator[] = [
    ...dnd,
    ...classes,
    ...races,
    ...elves,
    ...creatures,
    ...gods,
    ...cultures,
    ...world,
    ...medieval,
    ...places,
];

export const FEATURED_SLUG = "druid-names";

export const getGenerator = (slug: string) => generators.find((g) => g.slug === slug);

export const generatorsIn = (key: CategoryKey) => generators.filter((g) => g.category === key);

export const categoriesWithGenerators = () =>
    categories.map((c) => ({ ...c, generators: generatorsIn(c.key) })).filter((c) => c.generators.length > 0);

/** Same-category generators first, then a few from elsewhere, so every page links onward. */
export function relatedTo(g: Generator, count = 6): Generator[] {
    // The featured generator is always added first, so keep it out of the other lists to avoid showing it twice.
    const same = generatorsIn(g.category).filter((x) => x.slug !== g.slug && x.slug !== FEATURED_SLUG);
    const other = generators.filter((x) => x.category !== g.category && x.slug !== FEATURED_SLUG);
    const extra = g.slug === FEATURED_SLUG ? [] : [getGenerator(FEATURED_SLUG)!];
    return [...extra, ...same, ...other].slice(0, count);
}

/** "Druid Name Generator" -> "Druid Names", "Fantasy Surname Generator" -> "Fantasy Surnames". */
export const shortLabel = (g: Pick<Generator, "title">) =>
    g.title.endsWith(" Name Generator") ? g.title.replace(/ Name Generator$/, " Names") : g.title.replace(/ Generator$/, "s");

/** Strip the page content so only what name generation needs is sent to the browser. */
export const toConfig = (g: Generator): GeneratorConfig => {
    const { slug, names, surnames, femaleSurnames, epithets, avoid } = g;
    return {
        slug,
        // The browser shows this as the name's source ("Druid Names"), so send the short label.
        name: shortLabel(g),
        names,
        ...(surnames && { surnames }),
        ...(femaleSurnames && { femaleSurnames }),
        ...(epithets && { epithets }),
        ...(avoid && { avoid }),
    };
};

export const generatorPath = (slug: string) => `/name-generator/${slug}/`;
