import type { Generator } from "../types";
import { faqFree, list } from "./helpers";

export const races: Generator[] = [
    {
        slug: "barbarian-names",
        name: "Barbarian",
        category: "races",
        title: "Barbarian Name Generator",
        metaDescription: "Generate barbarian names with savage titles for berserkers, tribal warriors and wild heroes. Free fantasy names, unlimited.",
        intro: "Big, blunt names for berserkers, tribal champions and wild warriors from the edge of the map.",
        names: {
            male: {
                prefixes: ["Brog", "Kor", "Grum", "Thrag", "Vul", "Rok", "Hakk", "Dorn", "Ulr", "Skarn", "Bjar", "Gorm"],
                suffixes: ["ak", "nar", "ulf", "ok", "gar", "thor", "an", "rik", "ash", "un", "dur", "mar"],
            },
            female: {
                prefixes: ["Brun", "Gud", "Hel", "Kaar", "Rag", "Sig", "Thyr", "Ulf", "Val", "Yrs", "Dag", "Ask"],
                suffixes: ["a", "hild", "ra", "ny", "dis", "ka", "run", "ga", "ja", "wyn", "eth", "ild"],
            },
        },
        epithets: [
            "the Bear", "Skullsplitter", "of the Frozen Steppe", "Bloodaxe", "the Unchained", "Wolfbrother", "Stormfist",
            "the Howling", "Ironhide", "Mammothrider", "of the Red Hills",
        ],
        sections: [
            {
                heading: "What makes a barbarian name",
                body: [
                    "In fantasy, barbarians come from beyond the walls of civilisation: steppe riders, frozen-north raiders, jungle tribes. Their names are short and heavy, built from hard consonants, and often followed by a title earned in battle.",
                    "This generator builds one- or two-syllable names with that thump, and about a third of the time adds a title your warrior can boast about.",
                ],
            },
            {
                heading: "Tips",
                body: ["A title can also be ironic. A huge warrior called 'the Tiny' or a gentle giant called 'Skullsplitter' makes a memorable character."],
            },
        ],
        examples: [
            { name: "Thragak the Bear", gender: "Male", fit: "Chieftain's champion" },
            { name: "Brunhild Mammothrider", gender: "Female", fit: "Warrior of the tundra" },
            { name: "Skarnulf", gender: "Male", fit: "Exile looking for a new tribe" },
            { name: "Sigra Stormfist", gender: "Female", fit: "Berserker who fights unarmed" },
        ],
        faqs: [
            { q: "Are these names good for a DnD barbarian?", a: "Yes. They suit any race, though half-orcs and goliaths also have their own generators." },
            faqFree(),
            { q: "How do I choose a barbarian title?", a: "Base it on a famous deed, a beast your barbarian fought, or where they come from." },
        ],
    },
    {
        slug: "human-names",
        name: "Human",
        category: "races",
        title: "Fantasy Human Name Generator",
        metaDescription: "Generate fantasy human names with surnames for heroes, villagers and nobles in any setting. Free and unlimited.",
        intro: "Everyday fantasy names for humans of any realm: farmers, merchants, soldiers and the occasional chosen one.",
        names: {
            male: {
                prefixes: ["Al", "Bren", "Cal", "Ded", "Ed", "Fal", "Gor", "Jas", "Mer", "Ol", "Per", "Tob"],
                suffixes: ["dric", "nan", "lum", "rick", "mund", "kon", "don", "per", "rin", "ivar", "cival", "ias"],
            },
            female: {
                prefixes: ["Ad", "Bri", "Cass", "Ed", "Gwen", "Isol", "Jen", "Mar", "Ner", "Ros", "Sel", "Wil"],
                suffixes: ["ela", "anna", "ia", "ith", "da", "elle", "na", "ora", "issa", "ine", "wen", "ma"],
            },
        },
        surnames: {
            prefixes: ["Archer", "Baker", "Fletch", "Mill", "Shep", "Thatch", "Tan", "Cooper", "Wain", "Smith", "Fisher", "Carter"],
            suffixes: ["", "", "er", "ward", "herd", "er", "ner", "", "wright", "son", "", "son"],
        },
        sections: [
            {
                heading: "Names from trades and places",
                body: [
                    "In a typical medieval-fantasy world, many human family names come from a trade (Baker, Smith, Fletcher) or a place. These names are instantly believable and help ground a fantasy setting.",
                    "Given names here are slightly adjusted versions of old European names, familiar but not quite of our world.",
                ],
            },
        ],
        examples: [
            { name: "Brennan Fletcher", gender: "Male", fit: "Young archer drafted into war" },
            { name: "Isolela Thatcher", gender: "Female", fit: "Farmer's daughter with magic" },
            { name: "Merrick Wainwright", gender: "Male", fit: "Travelling merchant" },
            { name: "Rosanna Shepherd", gender: "Female", fit: "Village elder" },
        ],
        faqs: [
            { q: "What's the difference between this and the DnD Human generator?", a: "This one uses trade-based surnames for a classic fantasy village feel. The DnD version uses more varied, adventurous names." },
            faqFree(),
            { q: "Can I use these for NPCs?", a: "Yes. They are ideal for shopkeepers, guards and villagers." },
        ],
    },
    {
        slug: "halfling-names",
        name: "Halfling",
        category: "races",
        title: "Halfling Name Generator",
        metaDescription: "Generate halfling names with cosy family names for small folk in any fantasy world. Free and unlimited.",
        intro: "Cosy, rustic names for the small folk of fantasy: farmers, cooks, pipe-smokers and unlikely heroes.",
        names: {
            male: list(["Barnaby", "Dunstan", "Gilbert", "Hobson", "Jasper", "Nedley", "Orrin", "Pip", "Rumble", "Simkin", "Toddle", "Wilcome", "Burdock", "Fennick"]),
            female: list(["Amber", "Clover", "Daisy", "Hazel", "Marigold", "Pearl", "Primrose", "Rosie", "Sorrel", "Tansy", "Verbena", "Willow", "Myrtle", "Poppy"]),
        },
        surnames: {
            prefixes: ["Bram", "Burr", "Cobble", "Fair", "Grass", "Hay", "Hedge", "Oat", "Pickle", "Sweet", "Thistle", "Under"],
            suffixes: ["hill", "ow", "pot", "barrow", "cake", "stack", "row", "meadow", "brook", "hearth", "down", "wood"],
        },
        avoid: ["Bilbo", "Frodo", "Samwise", "Pippin", "Merry", "Bungo", "Baggins", "Gamgee", "Took", "Brandybuck"],
        sections: [
            {
                heading: "Small folk, homely names",
                body: [
                    "Halflings in fantasy love comfort, food and gardens, and their names reflect it: short, friendly given names and family names taken from the countryside, such as hills, hedges, barrows and brooks.",
                    "This generator avoids the names of famous book characters, so your halfling will be entirely your own.",
                ],
            },
        ],
        examples: [
            { name: "Hobson Hedgerow", gender: "Male", fit: "Gardener who dreams of adventure" },
            { name: "Primrose Oatcake", gender: "Female", fit: "Baker with a secret map" },
            { name: "Dunstan Underhill", gender: "Male", fit: "Respectable gentleman with odd relatives" },
            { name: "Marigold Burrow", gender: "Female", fit: "Fearless mushroom forager" },
        ],
        faqs: [
            { q: "Are halflings the same as hobbits?", a: "They are similar small folk. 'Hobbit' is a trademarked term from Tolkien's books, so most games use 'halfling'." },
            faqFree(),
            { q: "Is there a DnD version?", a: "Yes. Try the DnD Halfling Name Generator for names tuned to fifth edition." },
        ],
    },
    {
        slug: "dwarf-names",
        name: "Dwarf",
        category: "races",
        title: "Dwarf Name Generator",
        metaDescription: "Generate dwarf names with clan names for miners, smiths and warriors in any fantasy world. Free and unlimited.",
        intro: "Stone-hard names for dwarves: miners, smiths and warriors of the deep halls, each with a proud clan name.",
        names: {
            male: {
                prefixes: ["Brok", "Dag", "Grom", "Hjal", "Kaz", "Mor", "Nor", "Orm", "Skal", "Thrun", "Vig", "Yor"],
                suffixes: ["grim", "dek", "li", "nir", "dun", "bur", "rin", "ak", "dal", "gar", "rok", "vi"],
            },
            female: {
                prefixes: ["Ast", "Bryn", "Dis", "Fryd", "Gerd", "Hal", "Ing", "Ka", "Ola", "Sif", "Ull", "Vor"],
                suffixes: ["a", "dis", "hild", "ra", "veig", "run", "eth", "gerd", "ny", "laug", "da", "borg"],
            },
        },
        surnames: {
            prefixes: ["Ale", "Ash", "Boulder", "Copper", "Flint", "Gold", "Ore", "Quarry", "Rune", "Slate", "Steel", "Tunnel"],
            suffixes: ["brewer", "beard", "breaker", "kettle", "helm", "seeker", "hand", "song", "carver", "axe", "toe", "back"],
        },
        avoid: ["Balin", "Durin", "Thorin", "Dwalin", "Gimli", "Dain", "Thrain", "Thror", "Bombur", "Bofur", "Nori", "Ori", "Fili", "Kili", "Gloin", "Oin"],
        sections: [
            {
                heading: "Dwarven names",
                body: [
                    "Dwarven names in fantasy owe a lot to Old Norse, which is why so many share sounds with Viking names. They are short, solid and full of hard consonants, as if carved with a chisel.",
                    "Clan names often celebrate a craft, a material or a famous ancestor's beard. This generator skips the names of famous fictional dwarves, so your characters stay original.",
                ],
            },
        ],
        examples: [
            { name: "Kazdun Flintbreaker", gender: "Male", fit: "Miner who found something best left buried" },
            { name: "Sifhild Alebrewer", gender: "Female", fit: "Owner of the best tavern under the mountain" },
            { name: "Thrunrok Runecarver", gender: "Male", fit: "Rune priest" },
            { name: "Brynra Steelhelm", gender: "Female", fit: "Captain of the gate guard" },
        ],
        faqs: [
            { q: "Why do dwarf names sound Norse?", a: "Many fantasy dwarves are inspired by Norse myth, where dwarves were master smiths." },
            faqFree(),
            { q: "Is there a DnD version?", a: "Yes. Try the DnD Dwarf Name Generator." },
        ],
    },
    {
        slug: "gnome-names",
        name: "Gnome",
        category: "races",
        title: "Gnome Name Generator",
        metaDescription: "Generate gnome names for tinkers, garden gnomes and illusionists in any fantasy world. Whimsical and free.",
        intro: "Whimsical names for gnomes: inventors, illusionists, garden guardians and professional mischief-makers.",
        names: {
            male: {
                prefixes: ["Bor", "Fid", "Gim", "Jub", "Lum", "Nob", "Pod", "Rum", "Snib", "Tob", "Wim", "Zib"],
                suffixes: ["ble", "dle", "wick", "bo", "kin", "nock", "sy", "ber", "ple", "let", "ley", "zle"],
            },
            female: {
                prefixes: ["Bel", "Cor", "Dim", "Fen", "Gil", "Lil", "Mop", "Nel", "Pop", "Sis", "Tia", "Wil"],
                suffixes: ["la", "ina", "sy", "wick", "ette", "a", "ly", "pa", "kin", "ra", "bell", "ma"],
            },
        },
        surnames: {
            prefixes: ["Acorn", "Bramble", "Button", "Copper", "Dandel", "Mush", "Pebble", "Puddle", "Snail", "Toad", "Whisker", "Willow"],
            suffixes: ["cap", "toe", "kettle", "spoon", "ion", "room", "foot", "jump", "shell", "stool", "nose", "wisp"],
        },
        sections: [
            {
                heading: "Gnomes in folklore and fantasy",
                body: [
                    "Gnomes began as small earth spirits in Renaissance writings about the elements, and became the friendly garden gnomes of European folklore. Fantasy turned them into clever tinkers and illusionists.",
                    "Gnome names are playful, with bouncy endings like -ble, -wick and -kin, and family names that sound like something from a woodland storybook.",
                ],
            },
        ],
        examples: [
            { name: "Fidwick Acorncap", gender: "Male", fit: "Inventor of the self-stirring spoon" },
            { name: "Popsy Puddlejump", gender: "Female", fit: "Illusionist and prankster" },
            { name: "Nobble Mushroom", gender: "Male", fit: "Garden guardian" },
            { name: "Lilette Willowwisp", gender: "Female", fit: "Herbalist of the hedgerows" },
        ],
        faqs: [
            { q: "Where do gnomes come from?", a: "The word was popularised by the 16th-century writer Paracelsus, who described gnomes as earth spirits." },
            faqFree(),
            { q: "Is there a DnD version?", a: "Yes. Try the DnD Gnome Name Generator for nicknames and clan names." },
        ],
    },
    {
        slug: "half-orc-names",
        name: "Half-Orc",
        category: "races",
        title: "Half-Orc Name Generator",
        metaDescription: "Generate half-orc names for warriors and outcasts in any fantasy setting, with nicknames. Free and unlimited.",
        intro: "Names for half-orcs who walk between two peoples: rough orcish names, often softened by a human touch.",
        names: {
            male: {
                prefixes: ["Dar", "Gor", "Hag", "Krag", "Mar", "Nog", "Rak", "Tor", "Ug", "Var", "Zek", "Brag"],
                suffixes: ["en", "an", "ok", "us", "ric", "ar", "am", "ek", "ul", "on", "ash", "io"],
            },
            female: {
                prefixes: ["Ag", "Dra", "Grat", "Kas", "Mal", "Rhu", "Sha", "Tor", "Ush", "Vel", "Yag", "Zur"],
                suffixes: ["a", "ka", "na", "ra", "ia", "ith", "ga", "ena", "ell", "ya", "ess", "ina"],
            },
        },
        epithets: ["Halfblood", "the Quiet", "Tuskless", "the Wanderer", "Brokenhorn", "of No Clan"],
        sections: [
            {
                heading: "Between two worlds",
                body: [
                    "Half-orcs in fantasy often face suspicion from both orcs and humans, and their names can show which side they lean toward. These names keep orcish roots but add human-style endings like -en, -ric and -ena.",
                    "Some come with a nickname, often one given by others, which your half-orc might wear with pride or resent.",
                ],
            },
        ],
        examples: [
            { name: "Kragen Halfblood", gender: "Male", fit: "Mercenary with a soft heart" },
            { name: "Shaena", gender: "Female", fit: "Village blacksmith" },
            { name: "Torric the Quiet", gender: "Male", fit: "Monk seeking inner peace" },
            { name: "Malith of No Clan", gender: "Female", fit: "Wandering sellsword" },
        ],
        faqs: [
            { q: "Is there a DnD version?", a: "Yes. Try the DnD Half-Orc Name Generator." },
            faqFree(),
            { q: "Can I use these for orcs too?", a: "They work for orcs raised among humans. For full orcs, try the DnD Orc generator." },
        ],
    },
    {
        slug: "fairy-names",
        name: "Fairy",
        category: "races",
        title: "Fairy Name Generator",
        metaDescription: "Generate fairy names inspired by flowers, dew and moonlight for fairy-tale and folklore characters. Free and unlimited.",
        intro: "Delicate, flower-and-moonlight names for fairies, sprites and pixies from the old fairy tales.",
        names: {
            female: {
                prefixes: ["Ari", "Bel", "Clo", "Dai", "Fae", "Fern", "Lil", "Lun", "Mira", "Nim", "Pet", "Sil"],
                suffixes: ["wen", "ette", "via", "sy", "lin", "ia", "elle", "a", "bell", "ra", "aline", "ina"],
            },
            male: {
                prefixes: ["Ash", "Bri", "Dew", "Elm", "Fin", "Glim", "Jun", "Lark", "Moss", "Oak", "Rush", "Thorn"],
                suffixes: ["", "ar", "kin", "let", "o", "wick", "en", "by", "ling", "ie", "er", "an"],
            },
        },
        epithets: ["Dewdancer", "of the Silver Pond", "Moonpetal", "Starsprinkle", "of the Hawthorn Hill", "Glimmerwing", "Rosethorn", "Mistwing"],
        sections: [
            {
                heading: "Fairy names in folklore",
                body: [
                    "Fairies in European folklore are magical beings who live alongside, but apart from, humans, in hollow hills, flower meadows and woodland pools. Some are kind, many are tricky, and in many tales a fairy's true name holds power over them.",
                    "This generator creates light, musical names drawn from flowers, dew, stars and woodland things, with a fairy title on some.",
                ],
            },
        ],
        examples: [
            { name: "Lunette Moonpetal", gender: "Female", fit: "Queen of a moonlit glade" },
            { name: "Larkin", gender: "Male", fit: "Sprite who plays tricks on travellers" },
            { name: "Fernwen of the Silver Pond", gender: "Female", fit: "Water fairy" },
            { name: "Thornling Glimmerwing", gender: "Male", fit: "Guardian of a hawthorn tree" },
        ],
        faqs: [
            { q: "Why do fairies hide their names?", a: "In many folk tales, knowing a fairy's true name gives you power over them, so fairies often use a nickname." },
            faqFree(),
            { q: "Is there a DnD version?", a: "Yes. Try the DnD Fairy Name Generator." },
        ],
    },
];
