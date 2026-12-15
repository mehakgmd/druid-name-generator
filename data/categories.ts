import type { Category, CategoryKey } from "./types";

// Accents are darker shades of the Magical Melody palette, dark enough to read as small text (about 4.5:1 or better).
export const categories: Category[] = [
    {
        key: "dnd",
        name: "DnD Races",
        blurb: "Names for every playable people of fifth-edition fantasy, from tieflings and dragonborn to warforged and kenku.",
        accent: "#6b46fe",
    },
    {
        key: "classes",
        name: "Character Classes",
        blurb: "Names shaped by a calling: spellcasters, sworn warriors, sea raiders and the keepers of old groves.",
        accent: "#c0356f",
    },
    {
        key: "races",
        name: "Fantasy Races",
        blurb: "Classic fantasy peoples for any setting: stout dwarves, clever gnomes, wild barbarians and more.",
        accent: "#c24452",
    },
    {
        key: "elves",
        name: "Elves",
        blurb: "Flowing, melodic names for every elven people, from sunlit high courts to the lightless deep.",
        accent: "#8452e6",
    },
    {
        key: "creatures",
        name: "Creatures",
        blurb: "Names for the things that lurk, hunt and rule: dragons, demons, vampires and worse.",
        accent: "#9b3d9e",
    },
    {
        key: "gods",
        name: "Gods & Spirits",
        blurb: "Invented deities in the style of the great pantheons, for your own myths and campaign settings.",
        accent: "#6b46fe",
    },
    {
        key: "cultures",
        name: "Mythic Cultures",
        blurb: "Character names inspired by the sounds of ancient civilisations and their legends.",
        accent: "#c0356f",
    },
    {
        key: "world",
        name: "World Cultures",
        blurb: "Real-world style first and last names from around the globe, for modern and historical characters.",
        accent: "#c24452",
    },
    {
        key: "medieval",
        name: "Medieval & Ancient",
        blurb: "Names from castles, legions and longships: medieval peasants and lords, Roman citizens and Viking raiders.",
        accent: "#8452e6",
    },
    {
        key: "places",
        name: "Places",
        blurb: "Names for the map itself: villages, towns, cities, countries, continents, worlds and realms.",
        accent: "#9b3d9e",
    },
];

export const getCategory = (key: CategoryKey) => categories.find((c) => c.key === key)!;
