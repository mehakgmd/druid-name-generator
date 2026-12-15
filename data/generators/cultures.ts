import type { Generator } from "../types";

const freeToUse = {
    q: "Can I use these names for my characters?",
    a: "Yes. They are generated at random and free to use in stories, games and campaigns.",
};
const notHistorical = (people: string) => ({
    q: `Are these real ${people} names?`,
    a: `They are inspired by ${people} names and built from typical sounds, so some will match real names and some will be new. Check a reliable source if you need a specific meaning.`,
});

export const cultures: Generator[] = [
    {
        slug: "greek-names",
        name: "Greek",
        category: "cultures",
        title: "Greek Name Generator",
        metaDescription:
            "Generate ancient Greek-style names for heroes, philosophers and priestesses. Free mythology-inspired names for games and stories.",
        intro:
            "Heroic names in the style of ancient Greece, for warriors, philosophers, oracles and the heroes of your own myths.",
        names: {
            male: {
                prefixes: ["Alex", "Theo", "Dem", "Kall", "Lyk", "Nik", "Phil", "Aris", "Pyr", "Hel", "Leon", "Kle"],
                suffixes: ["andros", "medes", "ander", "ion", "os", "ias", "kles", "stratos", "ides", "on"],
            },
            female: {
                prefixes: ["Ari", "Calli", "Dai", "Eur", "Hel", "Thal", "Zen", "Pene", "Andro", "Kalyp", "Phae", "Xan"],
                suffixes: ["adne", "ope", "ia", "ene", "issa", "mene", "thea", "eia", "ora", "ina"],
            },
        },
        sections: [
            {
                heading: "About ancient Greek names",
                body: [
                    "Ancient Greek names were usually built from meaningful words: 'Nikandros' combines 'nike' (victory) and 'aner/andros' (man). Many honour gods, heroes and virtues.",
                    "Men's names often end in -os, -ias, -kles or -ander, and women's in -ia, -ene, -issa or -ope. This generator joins typical openings and endings to create names that sound at home in a Greek myth.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Match the name to the role: names with 'Nik' (victory) and 'Leon' (lion) suit warriors, while names with 'Theo' (god) suit priests and oracles.",
                ],
            },
        ],
        examples: [
            { name: "Nikandros", gender: "Male", fit: "Victorious general" },
            { name: "Kalliope", gender: "Female", fit: "Poet and oracle" },
            { name: "Demostratos", gender: "Male", fit: "Orator of the assembly" },
            { name: "Thalissa", gender: "Female", fit: "Sea captain's daughter" },
            { name: "Lykides", gender: "Male", fit: "Hunter from the mountains" },
        ],
        faqs: [notHistorical("ancient Greek"), freeToUse, {
            q: "Where can I find Greek god names?",
            a: "Try the Greek God Name Generator for invented deities in the same style.",
        }],
    },
    {
        slug: "norse-names",
        name: "Norse",
        category: "cultures",
        title: "Norse Name Generator",
        metaDescription:
            "Generate Norse and Viking-style names for warriors, shieldmaidens and jarls. Free names inspired by Old Norse for games and stories.",
        intro:
            "Strong, Viking-age names for raiders, shieldmaidens, skalds and jarls.",
        names: {
            male: {
                prefixes: ["Bjorn", "Sig", "Thor", "Ragn", "Ulf", "Hal", "Eir", "Gunn", "Leif", "Ivar", "Rolf", "Sven"],
                suffixes: ["ar", "mund", "vald", "gar", "finn", "helm", "rik", "ulf", "dar", "sten"],
            },
            female: {
                prefixes: ["Ast", "Sig", "Freyd", "Ing", "Hild", "Thyr", "Ragn", "Sol", "Gud", "Bryn"],
                suffixes: ["rid", "a", "hild", "dis", "borg", "vi", "run", "laug", "gerd", "ny"],
            },
        },
        surnames: {
            prefixes: ["Bjorn", "Erik", "Gunnar", "Halvar", "Ivar", "Leif", "Olaf", "Sigurd", "Thor", "Ulf"],
            suffixes: ["sson"],
        },
        femaleSurnames: {
            prefixes: ["Bjorn", "Erik", "Gunnar", "Halvar", "Ivar", "Leif", "Olaf", "Sigurd", "Thor", "Ulf"],
            suffixes: ["sdottir"],
        },
        sections: [
            {
                heading: "About Norse names",
                body: [
                    "Norse names come from the Viking age and often combine words for gods, animals, battle and protection: 'Thor' (the thunder god), 'ulf' (wolf), 'gunn' (battle), 'hild' (battle) and 'mund' (protection).",
                    "Instead of family names, Norse people used patronymics: 'son of' or 'daughter of' their father. This generator adds one, built from a common Norse given name with -sson or -sdottir.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Hard consonants like k, r, g and th give a strong Viking feel. Pair -sson with male names and -sdottir with female names for historical flavour.",
                ],
            },
        ],
        examples: [
            { name: "Ragnar Halvarsson", gender: "Male", fit: "Raider turned settler" },
            { name: "Astrid Leifsdottir", gender: "Female", fit: "Shieldmaiden and ship's captain" },
            { name: "Sigmund Ulfsson", gender: "Male", fit: "Skald with a sharp tongue" },
            { name: "Brynhild Olafsdottir", gender: "Female", fit: "Jarl's wife and true ruler" },
            { name: "Thorsten Ivarsson", gender: "Male", fit: "Berserker" },
        ],
        faqs: [notHistorical("Norse"), freeToUse, {
            q: "What do -sson and -sdottir mean?",
            a: "'Son of' and 'daughter of'. 'Leifsdottir' means 'daughter of Leif'.",
        }],
    },
    {
        slug: "ancient-egyptian-names",
        name: "Ancient Egyptian",
        category: "cultures",
        title: "Ancient Egyptian Name Generator",
        metaDescription:
            "Generate ancient Egyptian-style names for pharaohs, priests and scribes. Free mythology-inspired names for games and stories.",
        intro:
            "Names in the style of ancient Egypt, for pharaohs, priests, scribes and the people of the Nile.",
        names: {
            male: {
                prefixes: ["Amen", "Khaf", "Ram", "Sen", "Thut", "Hor", "Nef", "Ptah", "Kha", "Imho"],
                suffixes: ["hotep", "ra", "mose", "khet", "em", "sis", "ankh", "heb", "ses", "tep"],
            },
            female: {
                prefixes: ["Nef", "Nit", "Ker", "Mer", "Isi", "Hat", "Ankh", "Sekh", "Bast", "Nebt"],
                suffixes: ["et", "iti", "mut", "tiri", "nut", "sit", "ari", "hotep", "ankh", "ura"],
            },
        },
        sections: [
            {
                heading: "About ancient Egyptian names",
                body: [
                    "Ancient Egyptian names often include the name of a god, like Ra, Amun or Ptah, to show devotion and ask for protection. 'Hotep' means 'satisfied' or 'at peace', 'mose' means 'born of', and 'ankh' means 'life'.",
                    "This generator joins those elements into new names that sound like they belong on a tomb wall.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Names ending in -hotep or -mose suit priests and royal advisors. Names with 'Nef' (beautiful) suit nobles and queens.",
                ],
            },
        ],
        examples: [
            { name: "Amenhotep", gender: "Male", fit: "High priest of a sun temple" },
            { name: "Neferiti", gender: "Female", fit: "Queen and diplomat" },
            { name: "Khafankh", gender: "Male", fit: "Royal scribe" },
            { name: "Merit", gender: "Female", fit: "Physician of the palace" },
            { name: "Thutmose", gender: "Male", fit: "Young pharaoh" },
        ],
        faqs: [notHistorical("ancient Egyptian"), freeToUse, {
            q: "What does 'hotep' mean?",
            a: "It is usually translated as 'satisfied' or 'at peace', as in Amenhotep, 'Amun is satisfied'.",
        }],
    },
    {
        slug: "celtic-names",
        name: "Celtic",
        category: "cultures",
        title: "Celtic Name Generator",
        metaDescription:
            "Generate Celtic-style names inspired by Irish, Scottish and Welsh sounds. Free names for bards, rangers, druids and fantasy characters.",
        intro:
            "Lilting names inspired by Irish, Scottish Gaelic and Welsh, for bards, warriors, rangers and the folk of misty hills.",
        names: {
            male: {
                prefixes: ["Bran", "Cael", "Dru", "Fion", "Aod", "Ruad", "Tadh", "Lugh", "Finn", "Dair", "Morgh", "Conn"],
                suffixes: ["an", "wyn", "agh", "mhor", "ric", "dor", "nach", "ell", "ach", "ion"],
            },
            female: {
                prefixes: ["Ain", "Brig", "Ceri", "Eira", "Niam", "Mael", "Fionn", "Rhian", "Siob", "Aoi", "Gwen", "Mair"],
                suffixes: ["wen", "ith", "ara", "eth", "lyn", "mhara", "ene", "ia", "ail", "wyn"],
            },
        },
        sections: [
            {
                heading: "About Celtic names",
                body: [
                    "'Celtic' covers a family of languages, including Irish, Scottish Gaelic, Welsh, Cornish and Breton, and their names sound quite different. Irish and Gaelic names have clusters like 'mh', 'dh' and 'gh'; Welsh names favour 'wyn', 'wen' and 'rh'.",
                    "This generator mixes those sounds into new names that feel Celtic without belonging to one language.",
                ],
            },
            {
                heading: "Looking for druid names?",
                body: [
                    "Our Druid Name Generator uses similar sounds but adds druidic titles like 'of the Oak'. It is the best choice for druid characters.",
                ],
            },
        ],
        examples: [
            { name: "Branagh", gender: "Male", fit: "Warrior of a hill fort" },
            { name: "Rhianwen", gender: "Female", fit: "Bard of a travelling troupe" },
            { name: "Conndor", gender: "Male", fit: "Chieftain's heir" },
            { name: "Niamhara", gender: "Female", fit: "Seer with a fairy bargain" },
            { name: "Fionell", gender: "Male", fit: "Ranger of the borderlands" },
        ],
        faqs: [notHistorical("Celtic"), freeToUse, {
            q: "Are Celtic and druid names the same?",
            a: "They share sounds, but druid names here come with nature titles. Use the Druid Name Generator for druid characters.",
        }],
    },
    {
        slug: "chinese-names",
        name: "Chinese",
        category: "cultures",
        title: "Chinese Name Generator",
        metaDescription:
            "Generate Chinese mythology-inspired names for immortals, martial heroes and dragon-touched characters. Free names for games and stories.",
        intro:
            "Poetic names inspired by Chinese mythology, for immortals, martial heroes and dragon-touched wanderers.",
        names: {
            male: {
                prefixes: ["Wei", "Jun", "Ming", "Long", "Hao", "Zhi", "Bo", "Tian", "Kai", "Yun"],
                suffixes: ["lin", "feng", "yu", "chen", "hua", "xiang", "wen", "shan", "hai", "jie"],
            },
            female: {
                prefixes: ["Mei", "Xiu", "Lan", "Ying", "Yue", "Fang", "Qing", "Jia", "Hui", "Shu"],
                suffixes: ["ling", "hua", "xue", "rui", "li", "yan", "zhen", "xin", "mei", "ting"],
            },
        },
        surnames: {
            prefixes: ["Li", "Wang", "Zhang", "Liu", "Chen", "Yang", "Zhao", "Huang", "Zhou", "Wu", "Lin", "Bai"],
            suffixes: [""],
        },
        sections: [
            {
                heading: "About Chinese names",
                body: [
                    "Chinese given names are chosen for meaning, and each syllable is written with its own character: 'long' can mean dragon, 'feng' wind or phoenix, 'yue' moon and 'mei' beauty. Combined, they create a poetic, balanced name.",
                    "In Chinese the family name comes first. This generator shows the given name first so it reads naturally in English, followed by a common family name.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Soft sounds like Mei, Lan and Yue suit graceful characters, while Long, Hao and Feng suit warriors.",
                ],
            },
        ],
        examples: [
            { name: "Longfeng Zhao", gender: "Male", fit: "Swordsman of a mountain sect" },
            { name: "Yueling Bai", gender: "Female", fit: "Immortal of the moon palace" },
            { name: "Tianyu Lin", gender: "Male", fit: "Wandering scholar" },
            { name: "Meixue Zhou", gender: "Female", fit: "Healer in a remote village" },
            { name: "Haoshan Wu", gender: "Male", fit: "General of the imperial guard" },
        ],
        faqs: [notHistorical("Chinese"), freeToUse, {
            q: "Why is the family name last?",
            a: "So the name reads naturally in English. In Chinese order, 'Longfeng Zhao' would be 'Zhao Longfeng'.",
        }],
    },
    {
        slug: "hindu-names",
        name: "Hindu",
        category: "cultures",
        title: "Hindu Mythology Name Generator",
        metaDescription:
            "Generate Sanskrit-inspired names from Hindu mythology for heroes, sages and divine characters. Free names for games and stories.",
        intro:
            "Sanskrit-inspired names in the spirit of the great epics, for heroes, sages and divine characters.",
        names: {
            male: {
                prefixes: ["Arj", "Dev", "Raj", "Vish", "Kar", "Sur", "Ash", "Bhar", "Ved", "Ran"],
                suffixes: ["un", "endra", "an", "ya", "esh", "ata", "vir", "nath", "dev", "ika"],
            },
            female: {
                prefixes: ["Sit", "Laksh", "Par", "Rad", "Dur", "Sar", "Ush", "Anj", "Drau", "Gay"],
                suffixes: ["a", "mi", "vati", "ika", "ga", "swati", "ani", "ali", "adi", "ri"],
            },
        },
        sections: [
            {
                heading: "About Sanskrit names",
                body: [
                    "Many names in Hindu tradition come from Sanskrit and the great epics, the Mahabharata and the Ramayana. They carry meanings like light, virtue and courage, and many are still common today.",
                    "This generator joins Sanskrit-style roots and endings, such as 'Dev' (divine) and '-endra' (lord of), to create names in that style.",
                ],
            },
            {
                heading: "A note on respect",
                body: [
                    "These names belong to a living tradition and many are real names. Check the meaning of a name before using it for a villain or anything serious.",
                ],
            },
        ],
        examples: [
            { name: "Devendra", gender: "Male", fit: "Warrior prince" },
            { name: "Saraswati", gender: "Female", fit: "Learned sage" },
            { name: "Karnavir", gender: "Male", fit: "Loyal archer" },
            { name: "Ushani", gender: "Female", fit: "Dawn-blessed healer" },
            { name: "Vedanath", gender: "Male", fit: "Temple scholar" },
        ],
        faqs: [notHistorical("Sanskrit"), freeToUse, {
            q: "What does '-endra' mean?",
            a: "It comes from 'Indra' and is used to mean 'lord' or 'best of', as in Devendra, 'lord of the gods'.",
        }],
    },
    {
        slug: "aztec-names",
        name: "Aztec",
        category: "cultures",
        title: "Aztec Name Generator",
        metaDescription:
            "Generate Aztec and Nahuatl-style names for warriors, priests and nobles. Free mythology-inspired names for games and stories.",
        intro:
            "Nahuatl-style names for eagle and jaguar warriors, priests and nobles of a sun-worshipping empire.",
        names: {
            male: {
                prefixes: ["Itz", "Cuauh", "Tlal", "Quetz", "Tez", "Nez", "Mix", "Cipac", "Ahu", "Toch"],
                suffixes: ["coatl", "temoc", "oc", "tli", "alcoatl", "huatl", "catl", "pil", "itzin", "miqui"],
            },
            female: {
                prefixes: ["Xoch", "Citla", "Mal", "Coy", "Ten", "Tona", "Ixch", "Yaot", "Atz", "Necal"],
                suffixes: ["itl", "ali", "xochitl", "meh", "tzin", "ilia", "yotl", "ana", "ixtli", "tlin"],
            },
        },
        sections: [
            {
                heading: "About Aztec names",
                body: [
                    "Aztec names come from Nahuatl, the language of the Mexica, and often use words for eagle (cuauhtli), jaguar (ocelotl), flower (xochitl), serpent (coatl) and star (citlalli). The 'tl' and 'tz' sounds are very common.",
                    "Many Aztecs were named after the day of their birth in the ritual calendar, then gained other names through deeds.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Eagle- and jaguar-themed names suit warriors; flower names suit healers and priestesses. The ending -tzin was used as an honorific for nobles.",
                ],
            },
        ],
        examples: [
            { name: "Cuauhtemoc", gender: "Male", fit: "Eagle warrior" },
            { name: "Xochitl", gender: "Female", fit: "Healer and flower priestess" },
            { name: "Itzcoatl", gender: "Male", fit: "Obsidian-serpent priest" },
            { name: "Citlali", gender: "Female", fit: "Star-watcher" },
            { name: "Tochtzin", gender: "Male", fit: "Young noble" },
        ],
        faqs: [notHistorical("Aztec"), freeToUse, {
            q: "What does '-tzin' mean?",
            a: "It is a Nahuatl ending of respect or affection, often added to the names of nobles.",
        }],
    },
    {
        slug: "japanese-names",
        name: "Japanese",
        category: "cultures",
        title: "Japanese Name Generator",
        metaDescription:
            "Generate Japanese-style names inspired by myth and nature for samurai, shrine maidens and spirits. Free names for games and stories.",
        intro:
            "Names inspired by Japanese nature and legend, for samurai, shrine maidens, wanderers and spirits.",
        names: {
            male: {
                prefixes: ["Haru", "Ken", "Tak", "Ryu", "Shin", "Kazu", "Hiro", "Dai", "Sora", "Ren"],
                suffixes: ["to", "ki", "shi", "ya", "ro", "maru", "hiko", "suke", "ta", "ji"],
            },
            female: {
                prefixes: ["Sak", "Yuk", "Aki", "Han", "Mi", "Rin", "Ay", "Kao", "Hot", "Nat"],
                suffixes: ["ura", "e", "ko", "mi", "ka", "no", "ri", "ha", "aru", "suki"],
            },
        },
        sections: [
            {
                heading: "About Japanese names",
                body: [
                    "Japanese names often reflect nature, virtue and beauty, like 'sakura' (cherry blossom), 'ryu' (dragon), 'sora' (sky) and 'hiro' (wide, generous). Each part is usually written with a kanji character that sets its exact meaning.",
                    "This generator joins common name elements into given names. Add a family name in front for a full Japanese name.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Names ending in -maru or -hiko suit samurai and nobles, while -ko and -mi suit graceful characters. For warriors specifically, try the Samurai Name Generator.",
                ],
            },
        ],
        examples: [
            { name: "Ryuto", gender: "Male", fit: "Dragon-blooded swordsman" },
            { name: "Sakura", gender: "Female", fit: "Shrine maiden" },
            { name: "Hiromaru", gender: "Male", fit: "Young lord" },
            { name: "Yukino", gender: "Female", fit: "Snow spirit in disguise" },
            { name: "Shinsuke", gender: "Male", fit: "Travelling monk" },
        ],
        faqs: [notHistorical("Japanese"), freeToUse, {
            q: "Do the names have meanings?",
            a: "Each element has typical meanings, but the exact meaning of a Japanese name depends on which kanji are used to write it.",
        }],
    },
];
