import type { Generator } from "../types";

const freeToUse = {
    q: "Are these names free to use?",
    a: "Yes. Use them in campaigns, novels, games and streams without credit.",
};

export const creatures: Generator[] = [
    {
        slug: "dragon-names",
        name: "Dragon",
        category: "creatures",
        title: "Dragon Name Generator",
        metaDescription:
            "Generate dragon names with fearsome titles for ancient wyrms, wyverns and drakes. Free fantasy dragon names for DnD, books and games.",
        intro:
            "Ancient, rumbling names for wyrms, drakes and wyverns, many of them with a title whispered by the people who fear them.",
        names: {
            neutral: {
                prefixes: ["Ash", "Bal", "Cyth", "Drak", "Gor", "Ith", "Kael", "Mor", "Nyth", "Rhaz", "Syr", "Thraz", "Vor", "Xal", "Zyr", "Ur"],
                suffixes: ["agon", "ax", "erion", "ith", "orrax", "urn", "yss", "athar", "ion", "ex", "omir", "aeth", "ugal", "anth"],
            },
        },
        epithets: [
            "the Devourer", "the Black", "Worldeater", "the Golden", "of the Ashen Peaks", "the Undying", "Stormwing",
            "the Old Wyrm", "Hoardmother", "the Pale", "Flamecrown", "of the Sunken Vault", "the Merciless", "Skyrender",
        ],
        sections: [
            {
                heading: "What makes a great dragon name",
                body: [
                    "Dragons are the oldest and proudest monsters in fantasy, and their names should sound like it. Rolling r's, hissing s's and hard x's and z's give a sense of size and menace, while long endings like -orrax and -erion suggest age.",
                    "Titles do half the work. A dragon is rarely known by its true name alone; villages call it by a colour, a deed or the place it lairs. About one name in three here comes with such a title.",
                ],
            },
            {
                heading: "Naming dragons in your campaign",
                body: [
                    "Give a dragon two names: a true name that only scholars know, and a title the common folk use. Learning the true name can be a quest in itself, and in many stories knowing a dragon's true name grants power over it.",
                    "Match the title to the dragon's colour or element: 'Flamecrown' for a red, 'the Pale' for a white, 'of the Sunken Vault' for a sea dragon.",
                ],
            },
        ],
        examples: [
            { name: "Thrazorrax the Devourer", gender: "Any", fit: "Red dragon terrorising a mountain kingdom" },
            { name: "Nythaeth", gender: "Any", fit: "Ancient silver dragon in human disguise" },
            { name: "Vorurn Skyrender", gender: "Any", fit: "Storm dragon that circles the coast" },
            { name: "Syryss Hoardmother", gender: "Any", fit: "Dragon matriarch guarding a clutch of eggs" },
            { name: "Kaelagon of the Ashen Peaks", gender: "Any", fit: "Volcano-dwelling wyrm" },
        ],
        faqs: [
            {
                q: "Are these names male or female?",
                a: "Dragon names here are gender-neutral, so they suit any dragon. Pick a title like 'Hoardmother' if you want to show gender.",
            },
            {
                q: "What is a good name for a good-aligned dragon?",
                a: "Choose a softer name (fewer x's and z's) and a noble title like 'the Golden'.",
            },
            freeToUse,
        ],
    },
    {
        slug: "demon-names",
        name: "Demon",
        category: "creatures",
        title: "Demon Name Generator",
        metaDescription:
            "Generate demon names for fiends, devils and infernal lords, with dark titles. Free demon names for DnD, horror stories and games.",
        intro:
            "Harsh, infernal names for fiends, devils and abyssal princes, some with a title from the pits below.",
        names: {
            male: {
                prefixes: ["Abra", "Vaal", "Gor", "Kraz", "Mal", "Mor", "Ner", "Ozz", "Raz", "Thar", "Vash", "Xar", "Zeph", "Bel"],
                suffixes: ["azar", "goth", "ith", "oloch", "uul", "ezar", "akor", "ghast", "imon", "axis", "orrh", "ub"],
            },
            female: {
                prefixes: ["Ash", "Bel", "Lil", "Mal", "Nah", "Ser", "Vex", "Xyl", "Zah", "Kesh", "Ira", "Ys"],
                suffixes: ["iss", "ara", "ith", "ova", "ael", "ezra", "yth", "ahra", "eth", "ina", "isse", "ozra"],
            },
        },
        epithets: [
            "the Defiler", "of the Ninth Pit", "the Hungering", "Soulbinder", "the Whisperer", "Chainmaker",
            "the Thousand-Eyed", "of the Burning Throne", "Hollowcrown", "the Bargainer",
        ],
        sections: [
            {
                heading: "The sound of a demon's name",
                body: [
                    "Folklore and fiction give demons heavy, guttural names full of hard consonants and old-world endings like -oth, -oloch and -azar. Many fictional demons echo the style of names from ancient religious texts and grimoires, which lends them an air of forbidden learning.",
                    "This generator invents new names in that style rather than reusing names from real religious traditions, so they are safe to use for any villain.",
                ],
            },
            {
                heading: "Using demon names",
                body: [
                    "In many stories a demon's true name gives power over it. Consider making your demon's true name a secret your players must uncover, and let them hear only its title until then.",
                ],
            },
        ],
        examples: [
            { name: "Kraz'oloch the Hungering", gender: "Male", fit: "Demon lord who devours souls" },
            { name: "Lilezra", gender: "Female", fit: "Succubus-like tempter in a royal court" },
            { name: "Xarghast Chainmaker", gender: "Male", fit: "Devil who forges unbreakable contracts" },
            { name: "Vexyth the Whisperer", gender: "Female", fit: "Demon trapped in a cursed book" },
            { name: "Ozzub", gender: "Male", fit: "Small, spiteful imp" },
        ],
        faqs: [
            {
                q: "Are these real demon names?",
                a: "No. They are newly generated names in the style of fictional demons, not names taken from religious texts.",
            },
            {
                q: "Can I use these for devils too?",
                a: "Yes. Pick a title like 'the Bargainer' or 'Chainmaker' for a lawful, contract-making devil.",
            },
            freeToUse,
        ],
    },
    {
        slug: "vampire-names",
        name: "Vampire",
        category: "creatures",
        title: "Vampire Name Generator",
        metaDescription:
            "Generate elegant vampire names with aristocratic surnames for gothic horror, RPGs and fiction. Free and unlimited.",
        intro:
            "Elegant, old-world names for vampire counts, ageless courtesans and hungry fledglings, each with a family name from a crumbling estate.",
        names: {
            male: {
                prefixes: ["Adr", "Cas", "Dam", "Lucien", "Mor", "Nic", "Sebast", "Val", "Vlad", "Lor", "Ambr", "Corv"],
                suffixes: ["ian", "imir", "ien", "olai", "ius", "ain", "ric", "en", "oise", "elius", "ard", "anu"],
            },
            female: {
                prefixes: ["Carm", "Elis", "Isab", "Len", "Mir", "Sel", "Valer", "Viv", "Esm", "Lil", "Rav", "Ilean"],
                suffixes: ["illa", "abet", "eau", "ore", "ella", "ine", "ia", "ienne", "ara", "ith", "ova", "a"],
            },
        },
        surnames: {
            prefixes: ["Black", "Crim", "Dra", "Grav", "Mor", "Nach", "Rav", "Sang", "Vel", "Wolf", "Ash", "Thorn"],
            suffixes: ["wood", "son", "venor", "enhal", "tane", "tmar", "ensworth", "uine", "aris", "stein", "ford", "croft"],
        },
        sections: [
            {
                heading: "Why vampire names sound aristocratic",
                body: [
                    "Gothic fiction made the vampire an aristocrat: a count in a castle, a lady in a decaying manor. Ever since, vampire names have leaned toward old European nobility, with soft vowels, French and Eastern European endings and family names that sound like estates.",
                    "This generator mixes elegant given names with surnames from old houses, so the result sounds centuries old.",
                ],
            },
            {
                heading: "Naming a vampire character",
                body: [
                    "Old vampires often hide in plain sight, so give yours a human-sounding alias as well. A fledgling might still use the plain name they had in life; an elder might insist on the full name and title.",
                ],
            },
        ],
        examples: [
            { name: "Lucienius Ravensworth", gender: "Male", fit: "Count who has ruled from the shadows for 400 years" },
            { name: "Carmella Sanguine", gender: "Female", fit: "Socialite who never ages" },
            { name: "Vladimir Gravenhal", gender: "Male", fit: "Bitter vampire hunter turned vampire" },
            { name: "Selene Morvenor", gender: "Female", fit: "Matriarch of a vampire coven" },
            { name: "Corvian Thorncroft", gender: "Male", fit: "Fledgling who hates what he has become" },
        ],
        faqs: [
            {
                q: "What is a good vampire name?",
                a: "An elegant, old-fashioned given name with an aristocratic family name. Generate a few lists and pick one that suits your vampire's age and origin.",
            },
            {
                q: "Can I use these for a vampire OC or roleplay?",
                a: "Yes. They work for original characters, roleplay, tabletop games and fiction.",
            },
            freeToUse,
        ],
    },
    {
        slug: "werewolf-names",
        name: "Werewolf",
        category: "creatures",
        title: "Werewolf Name Generator",
        metaDescription:
            "Generate werewolf names with pack titles for lycanthropes, alphas and lone wolves. Free werewolf names for fiction, roleplay and games.",
        intro:
            "Rough, wild names for lycanthropes: pack alphas, cursed villagers and lone wolves, with a pack name earned under the full moon.",
        names: {
            male: {
                prefixes: ["Ulf", "Fen", "Rolf", "Gar", "Lyk", "Var", "Wulf", "Bryn", "Cade", "Dag", "Rand", "Thor"],
                suffixes: ["ric", "an", "gar", "mar", "en", "ulf", "er", "ok", "ald", "on", "rik", "ath"],
            },
            female: {
                prefixes: ["Luna", "Ulr", "Fen", "Ryl", "Sig", "Vel", "Wyl", "Kai", "Ash", "Brya", "Raw", "Sky"],
                suffixes: ["a", "ika", "ra", "ia", "ne", "da", "ith", "ey", "lyn", "wen", "is", "ah"],
            },
        },
        epithets: [
            "Bloodmoon", "Greyfang", "of the Howling Pack", "Silverbane", "Nightclaw", "the Feral", "Ironhide",
            "Moonborn", "Ashmane", "the Hunter", "Scarmuzzle",
        ],
        sections: [
            {
                heading: "Werewolf names in folklore and fiction",
                body: [
                    "Werewolf legends are found across Europe, and many names linked to them come from old words for 'wolf', such as the Germanic 'wulf' and the Greek 'lykos'. Fiction added packs, alphas and moon-themed titles.",
                    "This generator builds a human name with a wolfish edge, and often adds a pack title so you can tell the alpha from the omega at a glance.",
                ],
            },
        ],
        examples: [
            { name: "Fenrik Greyfang", gender: "Male", fit: "Alpha of a mountain pack" },
            { name: "Lunaika Moonborn", gender: "Female", fit: "Born werewolf who embraces the change" },
            { name: "Garald", gender: "Male", fit: "Villager hiding his curse" },
            { name: "Ashra Silverbane", gender: "Female", fit: "Werewolf who hunts her own kind" },
            { name: "Wulfmar of the Howling Pack", gender: "Male", fit: "Ancient pack elder" },
        ],
        faqs: [
            {
                q: "What does 'lycanthrope' mean?",
                a: "It comes from Greek 'lykos' (wolf) and 'anthropos' (human). It is another word for a werewolf.",
            },
            {
                q: "Can I use these names for a wolf pack?",
                a: "Yes. Generate a list, give the alpha the strongest title and give the rest of the pack the same pack name.",
            },
            freeToUse,
        ],
    },
    {
        slug: "angel-names",
        name: "Angel",
        category: "creatures",
        title: "Angel Name Generator",
        metaDescription:
            "Generate angel names with celestial titles for aasimar, celestials and guardian spirits. Free angel names for fantasy, games and fiction.",
        intro:
            "Bright, ringing names for celestials, guardian spirits and divine messengers, ending in the classic -el and -iel.",
        names: {
            male: {
                prefixes: ["Ab", "Ar", "Cas", "Ez", "Hal", "Ith", "Kam", "Mal", "Ram", "Sar", "Theo", "Zad"],
                suffixes: ["iel", "ael", "uel", "arel", "amiel", "ahel", "ion", "ariel", "ophiel", "ekiel", "athiel", "ias"],
            },
            female: {
                prefixes: ["Ari", "Cel", "Eli", "Ser", "Liv", "Mir", "Ora", "Sar", "Ten", "Yah", "Zar", "Aur"],
                suffixes: ["iel", "ael", "aphine", "ielle", "ara", "ina", "ithel", "ia", "ofiel", "ena", "ahel", "iah"],
            },
        },
        epithets: [
            "of the Seventh Choir", "the Radiant", "Dawnbringer", "the Watcher", "Lightbearer", "of the Silver Gate",
            "the Merciful", "Swordbearer", "the Fallen",
        ],
        sections: [
            {
                heading: "Why so many angel names end in -el",
                body: [
                    "Many angel names in Jewish and Christian tradition end in '-el', a Hebrew element meaning 'God', as in 'Gabriel' or 'Michael'. Fantasy and fiction have kept that ending as a sign of the celestial.",
                    "This generator creates new names with those classic endings, plus an optional title to show rank or role, from guardians to the fallen.",
                ],
            },
        ],
        examples: [
            { name: "Kamariel the Watcher", gender: "Male", fit: "Guardian who has never left his post" },
            { name: "Seraphine", gender: "Female", fit: "Herald of a sun deity" },
            { name: "Ithuel the Fallen", gender: "Male", fit: "Exiled angel seeking redemption" },
            { name: "Oraina Lightbearer", gender: "Female", fit: "Aasimar's celestial guide" },
            { name: "Zadekiel Swordbearer", gender: "Male", fit: "Warrior of the heavenly host" },
        ],
        faqs: [
            {
                q: "Are these real angel names?",
                a: "They are generated from classic angelic sounds rather than copied from a list. Because the endings are traditional, a few combinations may match names found in older texts by chance.",
            },
            {
                q: "Can I use these for an aasimar character?",
                a: "Yes. Aasimar often have a celestial guide or ancestor, and these names suit both.",
            },
            freeToUse,
        ],
    },
    {
        slug: "troll-names",
        name: "Troll",
        category: "creatures",
        title: "Troll Name Generator",
        metaDescription:
            "Generate troll names for bridge trolls, cave trolls and troll warlords. Grunting, funny and fearsome names for games and stories.",
        intro:
            "Lumpy, grunting names for bridge-keepers, cave trolls and troll chieftains, from the fearsome to the frankly silly.",
        names: {
            neutral: {
                prefixes: ["Grub", "Mog", "Snag", "Throk", "Urg", "Bolg", "Grum", "Krag", "Nub", "Skrag", "Drub", "Hork", "Zug", "Brak"],
                suffixes: ["gash", "nob", "tooth", "ug", "mire", "lump", "bash", "rot", "gut", "wart", "nose", "jaw"],
            },
        },
        epithets: [
            "Bridgekeeper", "the Stinking", "Rockchewer", "of the Under-Bridge", "Bonecruncher", "the Mossy", "Goatbiter", "the Big",
        ],
        sections: [
            {
                heading: "Trolls in folklore",
                body: [
                    "Trolls come from Scandinavian folklore, where they live in mountains, caves and under bridges. They are large, strong, often slow-witted, and in many tales they turn to stone in sunlight.",
                    "Troll names here are short and blunt, built from heavy syllables like 'Grub', 'Krag' and 'Mog'. Many get a nickname from what they eat or where they live.",
                ],
            },
        ],
        examples: [
            { name: "Grubgash Bridgekeeper", gender: "Any", fit: "Toll-collecting bridge troll" },
            { name: "Kragtooth", gender: "Any", fit: "Leader of a cave-troll band" },
            { name: "Nubwart the Mossy", gender: "Any", fit: "Gentle troll mistaken for a boulder" },
            { name: "Throkbash Bonecruncher", gender: "Any", fit: "Troll warlord" },
            { name: "Mognose", gender: "Any", fit: "Comic-relief troll who loves riddles" },
        ],
        faqs: [
            {
                q: "Are these troll names male or female?",
                a: "They are gender-neutral, so they suit any troll.",
            },
            {
                q: "Can I use these for a funny troll?",
                a: "Yes. Pair a short name like 'Nubwart' with a silly title like 'the Mossy' or 'Goatbiter'.",
            },
            freeToUse,
        ],
    },
    {
        slug: "creature-names",
        name: "Creature",
        category: "creatures",
        title: "Creature Name Generator",
        metaDescription:
            "Generate creature and monster names for beasts, mutants and mythical animals. Free names for fantasy, sci-fi and game worlds.",
        intro:
            "Strange names for new monsters and beasts: things that crawl, swim, fly or hide in the dark of your world.",
        names: {
            neutral: {
                prefixes: ["Gloom", "Skitter", "Thorn", "Mire", "Bone", "Ash", "Ghast", "Murk", "Shard", "Hollow", "Rot", "Frost", "Briar", "Deep", "Night", "Venom"],
                suffixes: ["maw", "crawler", "fang", "wing", "stalker", "back", "hound", "spine", "lurker", "beast", "drake", "worm", "tail", "shrike"],
            },
        },
        sections: [
            {
                heading: "Naming a new monster",
                body: [
                    "The best monster names tell you what the creature does before you see it. That is why so many are compounds: a body part or habitat plus a behaviour, like 'Mirelurker' or 'Bonecrawler'.",
                    "This generator works the same way, combining a dark or natural element with a hunting or body word. Use it to fill a bestiary quickly, then give your favourites a full write-up.",
                ],
            },
        ],
        examples: [
            { name: "Gloommaw", gender: "Any", fit: "Ambush predator of deep caves" },
            { name: "Skitterspine", gender: "Any", fit: "Swarm of armoured insects" },
            { name: "Mirelurker", gender: "Any", fit: "Swamp beast that hides beneath the water" },
            { name: "Frostshrike", gender: "Any", fit: "Ice bird that impales its prey" },
            { name: "Hollowhound", gender: "Any", fit: "Spectral dog that hunts by night" },
        ],
        faqs: [
            {
                q: "Can I use these names for sci-fi creatures?",
                a: "Yes. Many of the names work for alien beasts as well as fantasy monsters.",
            },
            {
                q: "How do I make the name fit my creature?",
                a: "Look for a name whose first half matches the habitat (Mire, Frost, Deep) and whose second half matches how it hunts (lurker, stalker, maw).",
            },
            freeToUse,
        ],
    },
];
