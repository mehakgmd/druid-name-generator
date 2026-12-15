import type { Generator } from "../types";

const freeToUse = {
    q: "Can I use these elf names in my book or game?",
    a: "Yes. Every name is generated at random and free to use in novels, campaigns, games and streams, without credit.",
};

export const elves: Generator[] = [
    {
        slug: "elf-names",
        name: "Elf",
        category: "elves",
        title: "Elf Name Generator",
        metaDescription:
            "Generate elf names with flowing first names and nature-inspired family names. Perfect for DnD, Pathfinder and fantasy fiction. Free and unlimited.",
        intro:
            "Graceful, flowing names for elves of every kind, with a family name drawn from leaf, star and river.",
        names: {
            male: {
                prefixes: ["Ael", "Cael", "Ela", "Fen", "Gal", "Ith", "Lae", "Mir", "Nae", "Riv", "Syl", "Thal", "Var", "Ery"],
                suffixes: ["ar", "andor", "ion", "ithil", "orn", "eth", "ael", "iel", "anis", "endil", "or", "ian"],
            },
            female: {
                prefixes: ["Ael", "Ari", "Cel", "Ela", "Ilyr", "Lia", "Mel", "Nym", "Shae", "Syl", "Tia", "Yla", "Eri", "Fae"],
                suffixes: ["wen", "ara", "ielle", "anna", "ith", "ys", "iel", "ora", "ea", "lyth", "aine", "issa"],
            },
        },
        surnames: {
            prefixes: ["Amber", "Dawn", "Leaf", "Moon", "Silver", "Star", "Sun", "Wind", "Dew", "Glimmer", "Mist", "Willow"],
            suffixes: ["whisper", "song", "bough", "brook", "shade", "petal", "veil", "fall", "dancer", "light", "spire", "weaver"],
        },
        sections: [
            {
                heading: "What makes a name sound elven",
                body: [
                    "Elven names in fantasy lean on soft, open sounds: lots of l, th, r, s and vowels, and very few harsh stops. Endings like -iel, -wen, -ion and -ith are common because they let a name trail off gently.",
                    "Many settings also give elves a family or house name in the common tongue, often a poetic compound like 'Silverbough'. This generator includes one so the name works straight away for a player character.",
                ],
            },
            {
                heading: "Elves in your setting",
                body: [
                    "If your world has several elven peoples, use the more specific generators for high elves, dark elves, night elves and blood elves so each culture sounds distinct. Use this general generator for wood elves, wandering elves, or a setting with one elven people.",
                ],
            },
        ],
        examples: [
            { name: "Caelandor Leafsong", gender: "Male", fit: "Wood elf ranger and reluctant guide" },
            { name: "Shaewen Moonbrook", gender: "Female", fit: "Bard who collects forgotten songs" },
            { name: "Ithiel Windweaver", gender: "Male", fit: "Scout of a forest kingdom" },
            { name: "Ylara Dawnpetal", gender: "Female", fit: "Young cleric of a dawn goddess" },
            { name: "Fenorn Mistveil", gender: "Male", fit: "Hermit who left elven society" },
        ],
        faqs: [
            {
                q: "What is a good elf name for DnD?",
                a: "Pick a two- or three-syllable first name with soft sounds and a poetic family name. In DnD 5e, elves often use a 'child name' until adulthood, so you could give your character a nickname too.",
            },
            {
                q: "What's the difference between elf and half-elf names?",
                a: "Half-elf names mix elven sounds with human ones, so they are usually shorter and plainer. Try the half-elf generator for those.",
            },
            freeToUse,
        ],
    },
    {
        slug: "high-elf-names",
        name: "High Elf",
        category: "elves",
        title: "High Elf Name Generator",
        metaDescription:
            "Generate high elf names for noble, ancient and magical elven houses. Long, regal elven names for DnD and fantasy, free and unlimited.",
        intro:
            "Long, regal names for the elves of the shining cities: archmages, court nobles and keepers of ancient lore.",
        names: {
            male: {
                prefixes: ["Aer", "Anar", "Ceril", "Elan", "Galad", "Ithor", "Loth", "Merel", "Quen", "Sael", "Taur", "Vael"],
                suffixes: ["andriel", "ion", "anor", "ithas", "orion", "aeris", "endil", "aras", "oril", "ethan", "ilion", "adan"],
            },
            female: {
                prefixes: ["Aer", "Amar", "Cel", "Elar", "Ilyth", "Liri", "Mae", "Nai", "Quen", "Sae", "Tael", "Ylis"],
                suffixes: ["ithra", "ienne", "ariel", "anthe", "aleth", "ynna", "orwen", "elys", "andra", "isse", "ithil", "eana"],
            },
        },
        surnames: {
            prefixes: ["Aur", "Cel", "Ilu", "Myth", "Sol", "Tel", "Val", "Xil"],
            suffixes: ["orath", "andis", "evar", "aeron", "anthor", "imar", "ennis", "eldor"],
        },
        sections: [
            {
                heading: "The sound of the high elves",
                body: [
                    "High elves are usually portrayed as the proudest and most traditional of the elven peoples, so their names are longer and more formal than other elves'. Where a wood elf might be called 'Fen', a high elf noble would insist on four syllables and a house name in their own tongue.",
                    "This generator uses longer endings like -andriel, -ithra and -orion, and builds the family name from elvish-sounding roots rather than common-tongue words.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "High elf characters often have a short use-name for friends. If you generate 'Galadorion Mythevar', your party might simply call him 'Gal'. That contrast is a great roleplay hook.",
                ],
            },
        ],
        examples: [
            { name: "Galadorion Mythevar", gender: "Male", fit: "Archmage of a crystal tower" },
            { name: "Liriariel Solandis", gender: "Female", fit: "Ambassador of an elven court" },
            { name: "Quenithas Aurorath", gender: "Male", fit: "Exiled prince seeking his crown" },
            { name: "Maeynna Telimar", gender: "Female", fit: "Lorekeeper of a sunken library" },
            { name: "Vaelanor Xilennis", gender: "Male", fit: "Bladesinger of an ancient house" },
        ],
        faqs: [
            {
                q: "How are high elf names different from other elf names?",
                a: "They are longer and more formal, and the family name is in an elvish style instead of a common-tongue word.",
            },
            {
                q: "Are these names from a specific game?",
                a: "No. They are original names in a classic high-fantasy style, so they fit any setting.",
            },
            freeToUse,
        ],
    },
    {
        slug: "dark-elf-names",
        name: "Dark Elf",
        category: "elves",
        title: "Dark Elf Name Generator",
        metaDescription:
            "Generate dark elf and drow-style names for underground cities, spider cults and shadowy houses. Sharp, sinister elven names, free and unlimited.",
        intro:
            "Sharp, sinister names for elves of the deep places: matriarchs, assassins and exiles of the lightless cities.",
        names: {
            male: {
                prefixes: ["Vris", "Ilv", "Jor", "Kel", "Mal", "Nym", "Phel", "Ryl", "Szor", "Vel", "Zak", "Xun"],
                suffixes: ["aun", "rel", "az", "nar", "rym", "ezz", "oth", "arn", "ix", "efyn", "ryn", "ek"],
            },
            female: {
                prefixes: ["Ak", "Bae", "Chal", "Eclav", "Ilh", "Lur", "Quav", "Shi", "Triel", "Vhal", "Zes", "Ysz"],
                suffixes: ["ra", "riss", "dra", "ae", "yrra", "ith", "yira", "ndra", "aste", "eth", "ira", "abra"],
            },
        },
        surnames: {
            prefixes: ["Vaen", "Dyr", "Hun", "Mizz", "Oblod", "Tlab", "Vrin", "Xor", "Zau", "Auv"],
            suffixes: ["rae", "'Ulvas", "zrin", "aryl", "dyrr", "barra", "lyl", "thara", "vyr", "'Ett"],
        },
        sections: [
            {
                heading: "How dark elf names sound",
                body: [
                    "Dark elves (often called drow in tabletop games) are usually depicted as an underground offshoot of the elven race, ruled by noble houses and harsh matriarchs. Their names keep the elven love of l, r and th, but add hard sounds like z, x, k and doubled consonants, and often apostrophes in house names.",
                    "This generator builds a personal name and a house name. House names with apostrophes suggest old, powerful families.",
                ],
            },
            {
                heading: "Tips for dark elf characters",
                body: [
                    "In many settings, female dark elves hold the highest ranks, so their names can be the longest and most elaborate. A male character who escaped that society might shorten his name or drop his house name entirely.",
                ],
            },
        ],
        examples: [
            { name: "Szorrym Xorlyl", gender: "Male", fit: "Assassin who works for the highest bidder" },
            { name: "Quavyrra Vrinbarra", gender: "Female", fit: "High priestess of a spider cult" },
            { name: "Kelaz", gender: "Male", fit: "Exile living on the surface" },
            { name: "Eclavith Mizz'Ett", gender: "Female", fit: "Matron mother of a minor house" },
            { name: "Ilvafein Oblodvyr", gender: "Male", fit: "Weaponmaster training the next generation" },
        ],
        faqs: [
            {
                q: "Are dark elves and drow the same thing?",
                a: "In many games and novels, yes: 'drow' is a common name for dark elves. Use these names for either.",
            },
            {
                q: "Why do some names have apostrophes?",
                a: "Apostrophes in house names suggest old or noble families. Leave them out if you prefer a simpler look.",
            },
            freeToUse,
        ],
    },
    {
        slug: "night-elf-names",
        name: "Night Elf",
        category: "elves",
        title: "Night Elf Name Generator",
        metaDescription:
            "Generate night elf names with moon, star and shadow family names for sentinels, druids and priestesses. Free and unlimited fantasy names.",
        intro:
            "Moonlit names for night elves: sentinels, moon priestesses and druids who wake when the sun goes down.",
        names: {
            male: {
                prefixes: ["Ara", "Fan", "Ill", "Jar", "Mal", "Ral", "Shan", "Tal", "Ther", "Var", "Ash", "Kel"],
                suffixes: ["dor", "dris", "ion", "ethor", "orn", "aeth", "anis", "arion", "oth", "ael", "ras", "iel"],
            },
            female: {
                prefixes: ["Aly", "Ele", "Lin", "Mae", "Nai", "Shan", "Syl", "Tyr", "Ys", "Ama", "Ilth", "Cyr"],
                suffixes: ["ndra", "ara", "elle", "ia", "lith", "athe", "ene", "ys", "ira", "anna", "esse", "ielle"],
            },
        },
        surnames: {
            prefixes: ["Moon", "Night", "Star", "Shadow", "Dusk", "Owl", "Silver", "Raven", "Gloom", "Twilight"],
            suffixes: ["whisper", "veil", "fall", "grove", "watcher", "blade", "bough", "leaf", "runner", "shroud"],
        },
        sections: [
            {
                heading: "Night elves in fantasy",
                body: [
                    "Night elves appear in fantasy as nocturnal forest dwellers with close ties to the moon, the stars and ancient woodland magic. Many are depicted as warriors, priestesses or druids who guard sacred groves after dark.",
                    "Their names in this generator combine flowing elven given names with family names drawn from the night: moon, star, owl and dusk.",
                ],
            },
        ],
        examples: [
            { name: "Shanara Moongrove", gender: "Female", fit: "Sentinel captain of a border wood" },
            { name: "Malethor Owlwatcher", gender: "Male", fit: "Druid who sleeps for centuries" },
            { name: "Tyrelle Starwhisper", gender: "Female", fit: "Priestess of the moon" },
            { name: "Kelarion Duskrunner", gender: "Male", fit: "Scout and tracker" },
            { name: "Ilthesse Nightshroud", gender: "Female", fit: "Warden of an ancient prison" },
        ],
        faqs: [
            {
                q: "Can I use these names for World of Warcraft characters?",
                a: "Yes, they work for any game with night elves, but check each game's naming rules (some do not allow spaces or certain characters).",
            },
            {
                q: "Do night elves need a surname?",
                a: "Not always. Many characters go by a single name; the surname is there if you want it.",
            },
            freeToUse,
        ],
    },
    {
        slug: "blood-elf-names",
        name: "Blood Elf",
        category: "elves",
        title: "Blood Elf Name Generator",
        metaDescription:
            "Generate blood elf names with sun, flame and ruby family names for proud, magic-hungry elves. Free fantasy names for games and stories.",
        intro:
            "Proud, fiery names for blood elves: sun-worshipping magisters, spellblades and rangers marked by loss.",
        names: {
            male: {
                prefixes: ["Aet", "Bel", "Dath", "Hal", "Kael", "Lor", "Rom", "Sal", "Tor", "Vyr", "Zael", "Ann"],
                suffixes: ["thir", "remar", "duin", "endis", "orian", "athe", "mar", "astin", "ion", "aris", "dor", "ethil"],
            },
            female: {
                prefixes: ["Ael", "Ely", "Lia", "Ly", "Mae", "Ora", "Sel", "Syl", "Thal", "Val", "Zae", "Lir"],
                suffixes: ["ndra", "sara", "dria", "ana", "yra", "ethe", "ina", "anis", "aria", "elle", "ys", "assa"],
            },
        },
        surnames: {
            prefixes: ["Sun", "Dawn", "Blaze", "Ember", "Flame", "Gold", "Ruby", "Phoenix", "Solar", "Crimson"],
            suffixes: ["walker", "fury", "heart", "ward", "spark", "blade", "mane", "fire", "glow", "thorn"],
        },
        sections: [
            {
                heading: "What sets blood elf names apart",
                body: [
                    "Blood elves are usually portrayed as a proud elven people who survived a great catastrophe and became hungry for magic. Their names keep a high-elven elegance, but their family names lean toward sun, fire and gold.",
                    "This generator pairs refined elven given names with fiery common-tongue surnames like 'Sunwalker' and 'Emberheart'.",
                ],
            },
        ],
        examples: [
            { name: "Kaelthir Sunfury", gender: "Male", fit: "Magister obsessed with lost power" },
            { name: "Lirdria Emberward", gender: "Female", fit: "Spellblade guarding a ruined city" },
            { name: "Salremar Goldmane", gender: "Male", fit: "Noble of a fallen house" },
            { name: "Valyra Phoenixspark", gender: "Female", fit: "Fire mage seeking rebirth" },
            { name: "Annorian Crimsonthorn", gender: "Male", fit: "Ranger hunting the undead" },
        ],
        faqs: [
            {
                q: "Can I use these names in an MMO?",
                a: "Yes, but most MMOs require a single word with no spaces, so use only the first name.",
            },
            {
                q: "What's the difference between blood elf and high elf names?",
                a: "Both are elegant, but blood elf surnames lean toward fire and sun, while high elf surnames are in an elvish style.",
            },
            freeToUse,
        ],
    },
    {
        slug: "half-elf-names",
        name: "Half-Elf",
        category: "elves",
        title: "Half-Elf Name Generator",
        metaDescription:
            "Generate half-elf names that blend elven grace with human familiarity. Great for DnD 5e and Pathfinder characters. Free and unlimited.",
        intro:
            "Names that live between two worlds: part elven grace, part human down-to-earth, just like the characters who carry them.",
        names: {
            male: {
                prefixes: ["Ad", "Cal", "Dar", "El", "Gar", "Hal", "Kel", "Lor", "Rhy", "Tam", "Wil", "Jor"],
                suffixes: ["ric", "ian", "en", "wyn", "eth", "an", "ion", "is", "ias", "el", "rin", "ell"],
            },
            female: {
                prefixes: ["Ari", "Bri", "Cel", "Ela", "Ili", "Kyr", "Lia", "Mer", "Nell", "Ros", "Syl", "Tess"],
                suffixes: ["a", "anne", "ia", "wen", "ys", "elle", "ith", "ara", "ie", "ine", "ora", "eth"],
            },
        },
        surnames: {
            prefixes: ["Ash", "Brook", "Fair", "Green", "Hart", "Holly", "Marsh", "River", "Thorn", "West", "Wren", "Bright"],
            suffixes: ["wood", "field", "water", "dale", "well", "ford", "brook", "leaf", "wind", "hollow", "stone", "ley"],
        },
        sections: [
            {
                heading: "Naming a half-elf",
                body: [
                    "Half-elves are born to one elven and one human parent, and their names often show which side raised them. A half-elf raised among humans may have a plain name like 'Tam'; one raised among elves may carry something more lyrical.",
                    "This generator blends the two: given names with a soft elven ending on a shorter human stem, and a human-style family name taken from the land.",
                ],
            },
        ],
        examples: [
            { name: "Kelwyn Ashford", gender: "Male", fit: "Diplomat who belongs everywhere and nowhere" },
            { name: "Liawen Brightwater", gender: "Female", fit: "Bard raised in a human city" },
            { name: "Rhyian Thornwood", gender: "Male", fit: "Ranger guarding the forest edge" },
            { name: "Sylith Hartwell", gender: "Female", fit: "Sorcerer with a fey-touched mother" },
            { name: "Darrin Westdale", gender: "Male", fit: "Rogue hiding his elven ears" },
        ],
        faqs: [
            {
                q: "Should a half-elf have an elven or human name?",
                a: "Either works. Pick based on who raised your character. This generator gives names that fit both worlds.",
            },
            {
                q: "Is this the same as the DnD half-elf generator?",
                a: "These names suit half-elves in any setting, including DnD 5e and Pathfinder.",
            },
            freeToUse,
        ],
    },
];
