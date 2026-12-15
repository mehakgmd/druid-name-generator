import type { Generator } from "../types";
import { faqFree } from "./helpers";

const placeFaq = {
    q: "Can these names match real places?",
    a: "Sometimes, especially for villages and towns, because they use real English place-name parts. That is part of what makes them sound believable.",
};

export const places: Generator[] = [
    {
        slug: "village-names",
        name: "Village",
        category: "places",
        title: "Village Name Generator",
        metaDescription: "Generate fantasy village names for maps, campaigns and stories: cosy, rustic hamlets and farming villages. Free and unlimited.",
        intro: "Cosy, rustic names for hamlets and farming villages, built the way real English villages got their names.",
        names: {
            neutral: {
                prefixes: ["Ash", "Barley", "Bramble", "Brook", "Elder", "Fern", "Hazel", "Holly", "Mill", "Oak", "Pebble", "Willow", "Thistle", "Mead"],
                suffixes: ["by", "combe", "dale", "field", "ford", "ham", "hollow", "hurst", "ley", "stead", "thorpe", "wick", "worth", "ton"],
            },
        },
        sections: [
            {
                heading: "How villages get their names",
                body: [
                    "Real English village names are usually a landmark plus a word for a settlement or landscape: -ham and -ton (homestead, farm), -ford (river crossing), -ley (clearing), -by and -thorpe (Norse for farm or village) and -combe (valley).",
                    "This generator uses the same pieces with plants and features you would find nearby, so the name hints at what the village is like.",
                ],
            },
        ],
        examples: [
            { name: "Brambleford", gender: "Riverside", fit: "Village by a thorny river crossing" },
            { name: "Millthorpe", gender: "Farming", fit: "Village grown up around a water mill" },
            { name: "Hazelcombe", gender: "Valley", fit: "Sheltered hamlet in a wooded valley" },
            { name: "Oakstead", gender: "Woodland", fit: "Settlement beside an ancient oak" },
        ],
        exampleColumn: "Type",
        faqs: [placeFaq, faqFree(), { q: "What does -thorpe mean?", a: "It comes from Old Norse and means a small farm or village." }],
    },
    {
        slug: "town-names",
        name: "Town",
        category: "places",
        title: "Town Name Generator",
        metaDescription: "Generate fantasy town names for market towns, ports and border towns on your maps. Free and unlimited.",
        intro: "Bustling names for market towns, harbour towns and border crossings on your map.",
        names: {
            neutral: {
                prefixes: ["Amber", "Black", "Brid", "Castle", "Cross", "Fair", "Grey", "King's", "Market", "Red", "Salt", "Stone", "Wester", "High"],
                suffixes: ["bridge", "bury", "chester", "crossing", "field", "gate", "haven", "holm", "mouth", "port", "ridge", "stow", "ton", "wall"],
            },
        },
        sections: [
            {
                heading: "Town names that tell a story",
                body: [
                    "Towns grow where people meet: at bridges, harbours, crossroads and castle gates. Endings like -bridge, -port, -mouth and -gate show why the town exists, while -chester and -bury (old words for a fort or stronghold) suggest a long history.",
                ],
            },
        ],
        examples: [
            { name: "Saltmouth", gender: "Port", fit: "Fishing town at a river mouth" },
            { name: "King's Crossing", gender: "Market", fit: "Town on the royal road" },
            { name: "Greychester", gender: "Fortified", fit: "Walled town around an old fort" },
            { name: "Wester Haven", gender: "Harbour", fit: "Last safe harbour before the open sea" },
        ],
        exampleColumn: "Type",
        faqs: [placeFaq, faqFree(), { q: "What does -chester mean?", a: "It comes from the Latin 'castra', a Roman fort, through Old English." }],
    },
    {
        slug: "city-names",
        name: "City",
        category: "places",
        title: "City Name Generator",
        metaDescription: "Generate fantasy city names for capitals, trade hubs and ancient metropolises. Grand, memorable names, free and unlimited.",
        intro: "Grand names for capitals, trading hubs and ancient cities of marble and spires.",
        names: {
            neutral: {
                prefixes: ["Aster", "Bal", "Cael", "Dor", "Eld", "Kor", "Lum", "Myr", "Nor", "Ost", "Sol", "Tal", "Val", "Zar"],
                suffixes: ["adon", "ava", "dor", "heim", "ia", "mar", "opolis", "oth", "ravel", "thas", "umbra", "yra", "ence", "grad"],
            },
        },
        sections: [
            {
                heading: "Naming a fantasy city",
                body: [
                    "Great cities often have grand, many-syllable names that echo the language of the people who built them. Endings like -opolis (Greek), -grad (Slavic) and -heim (Germanic) instantly suggest a culture, so choose one that matches your city's founders.",
                ],
            },
        ],
        examples: [
            { name: "Solmar", gender: "Capital", fit: "Shining seat of a sun-king" },
            { name: "Lumopolis", gender: "Scholarly", fit: "City of libraries and lamps" },
            { name: "Korgrad", gender: "Fortress", fit: "Iron-walled northern stronghold" },
            { name: "Myrava", gender: "Trade", fit: "Canal city of merchants" },
        ],
        exampleColumn: "Type",
        avoid: ["Waterdeep", "Baldur", "Neverwinter", "Minas", "Gondor", "Stormwind", "Orgrimmar", "Solitude", "Whiterun"],
        faqs: [
            { q: "How do I name a capital city?", a: "Use a grand, longer name, and consider a nickname like 'the City of Spires' for everyday use." },
            faqFree(),
            { q: "What do -opolis and -grad mean?", a: "Both mean 'city': -opolis is Greek, -grad is Slavic." },
        ],
    },
    {
        slug: "country-names",
        name: "Country",
        category: "places",
        title: "Country Name Generator",
        metaDescription: "Generate fantasy country and kingdom names for worldbuilding, maps and campaigns. Free and unlimited.",
        intro: "Names for kingdoms, empires and republics, the bold letters across your world map.",
        names: {
            neutral: {
                prefixes: ["Al", "Bel", "Cor", "Dun", "Esh", "Gal", "Ist", "Kar", "Lor", "Mor", "Ostr", "Ryn", "Tyr", "Vel"],
                suffixes: ["avia", "doria", "garth", "ia", "land", "mark", "mere", "onia", "oria", "ovar", "reach", "stan", "mar", "vale"],
            },
        },
        sections: [
            {
                heading: "Making a country sound real",
                body: [
                    "Real country names often end in a word for 'land' or 'people': -ia and -land, -mark (border land), -stan (Persian for 'place of'). A fantasy country with one of these endings feels instantly plausible.",
                    "Match the ending to the culture: -garth and -mark for a northern realm, -oria and -avia for a southern empire.",
                ],
            },
        ],
        examples: [
            { name: "Ostravia", gender: "Empire", fit: "Ancient southern empire" },
            { name: "Dunmark", gender: "Kingdom", fit: "Rugged border kingdom" },
            { name: "Galmere", gender: "Republic", fit: "Lake-country of merchant guilds" },
            { name: "Tyrgarth", gender: "Clanlands", fit: "Northern lands of feuding clans" },
        ],
        exampleColumn: "Type",
        avoid: ["Gondor", "Mordor", "Rohan", "Narnia", "Westeros", "Cormyr", "Lordaeron"],
        faqs: [
            { q: "What does -mark mean in a country name?", a: "A border land or frontier, as in Denmark." },
            faqFree(),
            { q: "Can I use these for planets?", a: "Some work, but try the World Name Generator for planets and whole worlds." },
        ],
    },
    {
        slug: "continent-names",
        name: "Continent",
        category: "places",
        title: "Continent Name Generator",
        metaDescription: "Generate fantasy continent names for world maps and campaign settings. Epic, ancient-sounding names, free and unlimited.",
        intro: "Ancient, sweeping names for the great landmasses of your world.",
        names: {
            neutral: {
                prefixes: ["Aer", "Bor", "Cyr", "Eth", "Hel", "Hyr", "Kal", "Mer", "Ny", "Pan", "Sar", "Thal", "Ul", "Zan"],
                suffixes: ["ania", "ea", "ithia", "opa", "ora", "undra", "arath", "ion", "esia", "ova", "alis", "ica"],
            },
        },
        sections: [
            {
                heading: "Names for whole landmasses",
                body: [
                    "Many real continent names are ancient and their origins debated, often from Greek or Latin, and most end in -a. Fantasy continents follow suit: long, vowel-rich names that feel older than any kingdom on them.",
                ],
            },
        ],
        examples: [
            { name: "Thalundra", gender: "Frozen", fit: "Icy southern continent" },
            { name: "Sarithia", gender: "Desert", fit: "Sun-scorched land of ruined empires" },
            { name: "Kalora", gender: "Temperate", fit: "Heartland of the old kingdoms" },
            { name: "Nyesia", gender: "Islands", fit: "Scattered archipelago-continent" },
        ],
        exampleColumn: "Type",
        avoid: ["Europa", "Africa", "Asia", "Faerun", "Tamriel", "Essos", "Pangea"],
        faqs: [
            { q: "Why do continent names end in -a?", a: "Most real continent names come from Latin or Greek forms that end in -a, and fantasy writers often follow the pattern." },
            faqFree(),
            { q: "How many continents should my world have?", a: "Any number. Two to five is common in fantasy settings, so each one has room for its own story." },
        ],
    },
    {
        slug: "world-names",
        name: "World",
        category: "places",
        title: "World Name Generator",
        metaDescription: "Generate fantasy world and planet names for campaign settings, novels and sci-fi. Free and unlimited.",
        intro: "Names for entire worlds and planets: the setting your whole campaign or novel lives in.",
        names: {
            neutral: {
                prefixes: ["Aeth", "Cal", "Erd", "Ith", "Kor", "Lum", "Mira", "Nym", "Ost", "Sol", "Ter", "Vyr", "Xan", "Zeph"],
                suffixes: ["eron", "ara", "ion", "is", "ora", "ath", "eth", "yx", "ea", "unis", "oria", "andra"],
            },
        },
        avoid: ["Eberron", "Azeroth", "Tamriel", "Golarion", "Toril", "Krynn", "Exandria", "Mystara", "Oerth", "Athas", "Theros", "Arrakis", "Terra"],
        sections: [
            {
                heading: "Naming a world",
                body: [
                    "A world's name sets the tone of everything in it. Soft, flowing names (Mirara, Lumea) suggest wonder; hard, sharp ones (Vyryx, Korath) suggest danger. The name is often what the people of the world call it, so think about who named it.",
                    "This generator skips the names of famous published game worlds, so yours will be original.",
                ],
            },
        ],
        examples: [
            { name: "Aetheron", gender: "High fantasy", fit: "World of floating islands" },
            { name: "Vyryx", gender: "Dark fantasy", fit: "Shadowed world under a red sun" },
            { name: "Solara", gender: "Mythic", fit: "World watched over by sun gods" },
            { name: "Xanunis", gender: "Sci-fi", fit: "Desert planet on a trade route" },
        ],
        exampleColumn: "Type",
        faqs: [
            { q: "Can I use these for sci-fi planets?", a: "Yes. Names with x, y and z sounds work especially well for alien worlds." },
            faqFree(),
            { q: "Will my world name clash with a famous game setting?", a: "The generator skips well-known published worlds, but search your favourite before publishing anything." },
        ],
    },
    {
        slug: "realm-names",
        name: "Realm",
        category: "places",
        title: "Realm Name Generator",
        metaDescription: "Generate fantasy realm names for kingdoms, magical planes and mythic lands. Evocative, free and unlimited.",
        intro: "Evocative names for realms: fey kingdoms, shadow planes, wild frontiers and mythic lands.",
        names: {
            neutral: {
                prefixes: ["Ash", "Dream", "Ever", "Frost", "Gloam", "Hollow", "Mist", "Shadow", "Star", "Storm", "Sun", "Thorn", "Twilight", "Wild"],
                suffixes: ["hold", "march", "mere", "realm", "reach", "shire", "spire", "vale", "wood", "wilds", "deep", "crown", "gate", "haven"],
            },
        },
        avoid: ["Shadowfell", "Thornhold", "Stormwind", "Everwood"],
        sections: [
            {
                heading: "What is a realm?",
                body: [
                    "A realm can be a kingdom, a domain ruled by a magical being, or a whole plane of existence. Realm names in fantasy are usually compounds of a mood (Twilight, Mist, Frost) and a kind of land (march, reach, vale, deep), so the name alone paints a picture.",
                ],
            },
        ],
        examples: [
            { name: "Gloamreach", gender: "Shadow plane", fit: "Land of endless dusk" },
            { name: "Dreamspire", gender: "Fey realm", fit: "Court of a fairy queen" },
            { name: "Frostmarch", gender: "Frontier", fit: "Frozen borderlands" },
            { name: "Sunhaven", gender: "Kingdom", fit: "Peaceful southern kingdom" },
        ],
        exampleColumn: "Type",
        faqs: [
            { q: "What's the difference between a realm and a country?", a: "A realm can be magical or otherworldly, like a fey court or a shadow plane. Countries are ordinary political lands." },
            faqFree(),
            { q: "What does 'march' mean in a realm name?", a: "A march is a border region, often defended by a lord called a marquess." },
        ],
    },
];
