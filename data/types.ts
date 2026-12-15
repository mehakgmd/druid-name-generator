export type Gender = "male" | "female" | "neutral";
export type GenderChoice = "random" | Gender;

/** Two-part name building blocks: a prefix and a suffix are joined into one name. */
export type Parts = { prefixes: string[]; suffixes: string[] };

/** Only the data the browser needs to generate names. */
export type GeneratorConfig = {
    slug: string;
    name: string;
    names: Partial<Record<Gender, Parts>>;
    /** Optional second word, e.g. a family name. */
    surnames?: Parts;
    /** Family names used instead of `surnames` for female names (e.g. Norse -sdottir). */
    femaleSurnames?: Parts;
    /** Optional title appended to some names, e.g. "the Grey". */
    epithets?: string[];
    /** Real names the generator must never produce (compared with the first word, case-insensitive). */
    avoid?: string[];
};

export type CategoryKey =
    | "dnd"
    | "classes"
    | "races"
    | "elves"
    | "creatures"
    | "gods"
    | "cultures"
    | "world"
    | "medieval"
    | "places";

export type Generator = GeneratorConfig & {
    category: CategoryKey;
    /** H1, e.g. "Druid Name Generator". */
    title: string;
    metaDescription: string;
    intro: string;
    sections: { heading: string; body: string[] }[];
    examples: { name: string; gender: string; fit: string }[];
    /** Heading for the examples table's second column; defaults to "Gender" (places use "Type"). */
    exampleColumn?: string;
    faqs: { q: string; a: string }[];
};

export type Category = {
    key: CategoryKey;
    name: string;
    blurb: string;
    /** Accent colour used for cards and highlights in this category. */
    accent: string;
};
