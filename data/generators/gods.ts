import type { Generator } from "../types";

const invented = {
    q: "Are these real gods?",
    a: "No. They are new names built from the sounds of the pantheon, for fiction, games and worldbuilding. The generator skips the best-known real gods' names, so what you get is meant to be original.",
};
const freeToUse = {
    q: "Can I use these god names in my setting?",
    a: "Yes. They are free to use in campaigns, novels and games, without credit.",
};

export const gods: Generator[] = [
    {
        slug: "greek-god-names",
        avoid: ["Helios","Selene","Rheia","Rhea","Europe","Kronos","Hestia","Hera","Gaia","Nike","Eos","Thalia","Kalliope","Asteria","Phoebe","Doris"],
        name: "Greek God",
        category: "gods",
        title: "Greek God Name Generator",
        metaDescription:
            "Generate Greek-style god and goddess names with domains for your own pantheon. Invented Olympian-sounding deities for games and fiction.",
        intro:
            "New gods and goddesses in the Olympian style, each paired with a domain so your pantheon writes itself.",
        names: {
            male: {
                prefixes: ["Aer", "Chry", "Dor", "Hes", "Kor", "Lyk", "Pyr", "Thal", "Xan", "Iap", "Ker", "Phor"],
                suffixes: ["eus", "on", "ades", "ios", "aios", "andros", "ymos", "eon", "aster", "ophon", "ikos", "eas"],
            },
            female: {
                prefixes: ["Ast", "Eur", "Heme", "Ker", "Mel", "Nyk", "Pha", "Rhe", "Thal", "Kall", "Io", "Selen"],
                suffixes: ["ia", "ope", "eia", "ene", "aia", "ione", "the", "ora", "ike", "issa", "is", "ea"],
            },
        },
        epithets: [
            "god of storms", "goddess of the hearth", "god of the vine", "goddess of the hunt", "god of thresholds",
            "goddess of dreams", "god of the forge", "goddess of the sea-foam", "god of oaths", "goddess of the harvest",
            "god of the night sky", "goddess of memory",
        ],
        sections: [
            {
                heading: "How Greek deity names sound",
                body: [
                    "Greek gods' names often end in -eus, -on or -os for gods and -a, -e or -ia for goddesses, and many are built from words describing the god's power. Building on those patterns makes an invented god feel at home in a Greek-inspired world.",
                    "This generator adds a domain to about a third of the names. Domains like storms, the hunt or the forge are the backbone of any polytheistic setting.",
                ],
            },
            {
                heading: "Building your own pantheon",
                body: [
                    "Start with a small family: a ruling pair, a few children and a rival. Generate names until each feels distinct, then give each a domain that does not overlap with the others.",
                ],
            },
        ],
        examples: [
            { name: "Pyreon, god of the forge", gender: "Male", fit: "Smith-god of a volcanic island" },
            { name: "Nykione", gender: "Female", fit: "Goddess of night and secrets" },
            { name: "Thalaster, god of oaths", gender: "Male", fit: "Judge of the gods" },
            { name: "Selenora, goddess of dreams", gender: "Female", fit: "Mother of nightmares and visions" },
            { name: "Lykymos", gender: "Male", fit: "Wolf-god of wild places" },
        ],
        faqs: [invented, freeToUse, {
            q: "How do I add a domain to a name?",
            a: "About one name in three comes with a domain. Generate again to get more, or add your own after the name.",
        }],
    },
    {
        slug: "roman-god-names",
        avoid: ["Janus","Faunus","Flora","Pomona","Juno","Fortuna","Victoria","Ceres","Saturnus","Silvanus","Terminus","Aurora","Salus","Fides","Pax","Luna"],
        name: "Roman God",
        category: "gods",
        title: "Roman God Name Generator",
        metaDescription:
            "Generate Roman-style god and goddess names with Latin domains. Invented deities for empire settings, games and fiction.",
        intro:
            "Latin-sounding deities for imperial cults, household shrines and the gods of your own empire.",
        names: {
            male: {
                prefixes: ["Aug", "Cael", "Fav", "Jav", "Luc", "Mag", "Quir", "Sil", "Ter", "Vir", "Ver", "Sat"],
                suffixes: ["us", "anus", "inus", "ius", "or", "ens", "ulus", "atus", "o", "ilis", "itor", "ex"],
            },
            female: {
                prefixes: ["Aur", "Cer", "Fel", "Fort", "Jun", "Lav", "Pol", "Sal", "Ter", "Vic", "Fid", "Pax"],
                suffixes: ["a", "ina", "ia", "ona", "ella", "itas", "illa", "ora", "ula", "entia", "ilia", "ana"],
            },
        },
        epithets: [
            "god of boundaries", "goddess of victory", "god of the harvest", "goddess of the hearth", "god of roads",
            "goddess of fortune", "god of the legions", "goddess of springs", "god of doorways", "goddess of good faith",
        ],
        sections: [
            {
                heading: "Roman gods and their names",
                body: [
                    "Roman religion honoured major gods alongside countless smaller deities of places, household tasks and virtues. Names usually take Latin endings: -us for gods, -a or -ia for goddesses, and -itas or -entia for personified virtues.",
                    "This generator follows those patterns to create new Latin-style deities, with domains that suit the practical, civic nature of Roman religion.",
                ],
            },
        ],
        examples: [
            { name: "Terminor, god of boundaries", gender: "Male", fit: "Guardian of the empire's borders" },
            { name: "Fortella", gender: "Female", fit: "Goddess of luck worshipped by gamblers" },
            { name: "Viratus, god of the legions", gender: "Male", fit: "Soldier's patron" },
            { name: "Salona, goddess of springs", gender: "Female", fit: "Healing goddess of a spa town" },
            { name: "Javulus", gender: "Male", fit: "God of doors and beginnings" },
        ],
        faqs: [invented, freeToUse, {
            q: "What's the difference between Roman and Greek god names?",
            a: "Roman names use Latin endings (-us, -a, -itas) while Greek names use Greek ones (-eus, -os, -ia, -e).",
        }],
    },
    {
        slug: "norse-god-names",
        avoid: ["Baldur","Balder","Hodur","Vidar","Ullr","Frigg","Idunn","Sigyn","Snotra","Ran","Hel","Sol","Eir","Gefjun","Hlin","Var","Skadi","Magni","Bragi","Hermod"],
        name: "Norse God",
        category: "gods",
        title: "Norse God Name Generator",
        metaDescription:
            "Generate Norse-style god and goddess names for Viking pantheons, with domains. Invented Aesir- and Vanir-style deities for games and fiction.",
        intro:
            "Hard, ringing names for the gods of a northern pantheon, the kind that would be shouted across a mead hall.",
        names: {
            male: {
                prefixes: ["Bal", "Forn", "Had", "Mag", "Ulv", "Vig", "Hrim", "Sk", "Ond", "Grim", "Herm", "Brag"],
                suffixes: ["ur", "ir", "ar", "ung", "vald", "nir", "mund", "ulf", "dor", "rik", "gard", "on"],
            },
            female: {
                prefixes: ["Eir", "Fry", "Gef", "Hlin", "Ida", "Sigr", "Sk", "Var", "Sne", "Rag", "Hal", "Sol"],
                suffixes: ["a", "dis", "run", "hild", "ja", "gerd", "veig", "laug", "borg", "ny", "rid", "unn"],
            },
        },
        epithets: [
            "god of the frozen sea", "goddess of the loom", "god of the hunt", "goddess of healing", "god of the bridge",
            "goddess of winter", "god of the longships", "goddess of oaths", "god of battle-fury", "goddess of the hearth",
        ],
        sections: [
            {
                heading: "The style of Norse divine names",
                body: [
                    "Norse mythology has two families of gods, the Aesir and the Vanir, plus giants, elves and other powers. Their names are short and strong, built from Old Norse words, with endings like -ur, -ir, -run and -dis.",
                    "This generator invents new names in that sound, so you can expand the northern pantheon for your campaign without contradicting the myths.",
                ],
            },
        ],
        examples: [
            { name: "Hrimvald, god of the frozen sea", gender: "Male", fit: "Giant-born god of icebergs" },
            { name: "Eirdis, goddess of healing", gender: "Female", fit: "Patron of field healers" },
            { name: "Ondur", gender: "Male", fit: "God of skiing and archery" },
            { name: "Sigrrun", gender: "Female", fit: "Goddess of loyalty" },
            { name: "Bragmund, god of the longships", gender: "Male", fit: "Patron of raiders and traders" },
        ],
        faqs: [invented, freeToUse, {
            q: "What is the difference between the Aesir and the Vanir?",
            a: "In Norse myth the Aesir are often associated with war and rule, the Vanir with fertility and nature. You can assign your invented gods to either family.",
        }],
    },
    {
        slug: "egyptian-god-names",
        avoid: ["Bastet","Hathor","Maat","Tefnut","Wadjet","Neith","Mut","Amenra","Amun","Ptah","Shu","Min","Khonsu","Hapi","Sekhmet","Serket","Nekhbet","Seb","Geb"],
        name: "Egyptian God",
        category: "gods",
        title: "Egyptian God Name Generator",
        metaDescription:
            "Generate ancient Egyptian-style god and goddess names with animal forms and domains. Invented deities for games, stories and worldbuilding.",
        intro:
            "Deities in the style of ancient Egypt, many with the animal-headed form their temples would show.",
        names: {
            male: {
                prefixes: ["Amen", "Heh", "Khon", "Mer", "Nef", "Ptar", "Seb", "Shes", "Tem", "Wep", "Hap", "Ank"],
                suffixes: ["et", "ankh", "sut", "ef", "hor", "ti", "mose", "u", "em", "aw", "ra", "kher"],
            },
            female: {
                prefixes: ["Bas", "Hat", "Mai", "Mer", "Nebt", "Nit", "Ser", "Sekh", "Tew", "Wed", "Meh", "Ast"],
                suffixes: ["et", "hes", "at", "ret", "ys", "ut", "ka", "esh", "nut", "jet", "ra", "it"],
            },
        },
        epithets: [
            "the falcon-headed", "the jackal-headed", "the lioness", "the ibis-headed", "the crocodile lord",
            "the cobra", "lady of the Nile", "lord of the western desert", "keeper of the scales", "the ram-headed",
        ],
        sections: [
            {
                heading: "How Egyptian divine names work",
                body: [
                    "Ancient Egyptian gods were often shown with the head of an animal linked to their power: a falcon, a jackal, a lioness or an ibis. Their names are short and built from sounds like 'ankh', 'hotep', 'nefer' and 'ra'.",
                    "This generator creates new deity names from those sounds, and adds an animal form or title to some of them.",
                ],
            },
        ],
        examples: [
            { name: "Khonhor the falcon-headed", gender: "Male", fit: "God of the noon sun" },
            { name: "Sekhret the lioness", gender: "Female", fit: "Goddess of plague and healing" },
            { name: "Wepaw, lord of the western desert", gender: "Male", fit: "Guide of lost travellers" },
            { name: "Nebtut", gender: "Female", fit: "Goddess of the household" },
            { name: "Sebkher the crocodile lord", gender: "Male", fit: "God of the river's dangers" },
        ],
        faqs: [invented, freeToUse, {
            q: "Why do Egyptian gods have animal heads?",
            a: "Animals represented qualities the Egyptians associated with each god, such as the falcon's sight or the jackal's link to the dead.",
        }],
    },
    {
        slug: "celtic-god-names",
        avoid: ["Belenos","Cernunnos","Lugus","Taranis","Morrigan","Epona","Sirona","Sulis","Rosmerta","Dagda","Ogmios","Smertrios","Nodens","Grannus","Brigantia","Damona","Arnemetia","Coventina","Borvo"],
        name: "Celtic God",
        category: "gods",
        title: "Celtic God Name Generator",
        metaDescription:
            "Generate Celtic-style god and goddess names for Irish, Welsh and Gaulish-inspired pantheons. Invented deities for druids and fantasy worlds.",
        intro:
            "Old-sounding deities for druid circles and Celtic-inspired worlds, from river goddesses to horned lords of the wild.",
        names: {
            male: {
                prefixes: ["Bev", "Cair", "Dagd", "Gran", "Lou", "Nod", "Og", "Smar", "Taran", "Ver", "Bor", "Cunn"],
                suffixes: ["enos", "unnos", "ach", "us", "ios", "an", "ovix", "atis", "ognos", "oros", "maros", "agos"],
            },
            female: {
                prefixes: ["Ana", "Bod", "Bri", "Dam", "Eso", "Mor", "Nant", "Ros", "Sev", "Sol", "Arn", "Coven"],
                suffixes: ["a", "ona", "ena", "ina", "ia", "ovna", "wena", "antia", "is", "ura", "ica", "ana"],
            },
        },
        epithets: [
            "the horned one", "lady of the river", "lord of the oak", "mother of the land", "the bright one",
            "keeper of the sacred well", "lord of the wild hunt", "lady of the crossroads",
        ],
        sections: [
            {
                heading: "The sound of Celtic gods",
                body: [
                    "Celtic deities are known from Gaulish inscriptions, Roman accounts and medieval Irish and Welsh literature. Many were tied to specific rivers, hills and tribes, and Gaulish names often end in -os, -on, -is and -a.",
                    "This generator builds new deity names in a Gaulish and Insular Celtic style. They suit druids' patron gods, local spirits of a river or hill, or a whole invented pantheon.",
                ],
            },
        ],
        examples: [
            { name: "Cairunnos the horned one", gender: "Male", fit: "Antlered lord of beasts and the wild wood" },
            { name: "Solona, lady of the river", gender: "Female", fit: "Healing goddess of a hot spring" },
            { name: "Taranovix", gender: "Male", fit: "Thunder god of a hill tribe" },
            { name: "Bodantia, mother of the land", gender: "Female", fit: "Earth goddess honoured at harvest" },
            { name: "Granoros, lord of the oak", gender: "Male", fit: "Patron of a druid circle" },
        ],
        faqs: [invented, freeToUse, {
            q: "Are these good for a druid's patron deity?",
            a: "Yes. Pick a deity with a nature title like 'lord of the oak' and use it in your druid's prayers and backstory.",
        }],
    },
    {
        slug: "japanese-god-names",
        avoid: ["Kagutsuchi","Amaterasu","Takamimusubi","Kunitokotachi","Toyouke"],
        name: "Japanese God",
        category: "gods",
        title: "Japanese God Name Generator",
        metaDescription:
            "Generate Japanese-style kami and deity names for shrines, spirits and Shinto-inspired worlds. Invented names for games and fiction.",
        intro:
            "Kami of rivers, mountains and household gates, with names built in the style of Japanese mythology.",
        names: {
            neutral: {
                prefixes: ["Ama", "Haya", "Iwa", "Kaga", "Kuni", "Mizu", "Oya", "Taka", "Toyo", "Yama", "Hiru", "Kaze"],
                suffixes: ["tsuchi", "hime", "nushi", "mikoto", "hiko", "kami", "tsumi", "no-kami", "musubi", "tama", "nagi", "oka"],
            },
        },
        epithets: [
            "kami of the mountain", "kami of the river ford", "spirit of the old cedar", "guardian of the gate",
            "kami of the rice field", "spirit of the north wind", "kami of the hot spring",
        ],
        sections: [
            {
                heading: "Kami and their names",
                body: [
                    "In Shinto, kami are the gods and spirits present in nature, places and ancestors. There are said to be countless kami, from great deities of the sun and storm to the spirit of a single old tree.",
                    "Many kami names combine nature words with honorific endings such as '-hime' (princess), '-hiko' (prince), '-nushi' (master) and '-mikoto' (an honorific for gods). This generator uses those patterns to create new spirits for your world.",
                ],
            },
            {
                heading: "A note on respect",
                body: [
                    "Shinto is a living religion. These invented names are meant for fiction and games, and avoid reusing the names of major real kami.",
                ],
            },
        ],
        examples: [
            { name: "Yamanushi, kami of the mountain", gender: "Any", fit: "Spirit worshipped by a village of woodcutters" },
            { name: "Mizuhime", gender: "Any", fit: "Gentle river spirit" },
            { name: "Kazetsumi, spirit of the north wind", gender: "Any", fit: "Bringer of winter storms" },
            { name: "Toyomusubi", gender: "Any", fit: "Kami of abundant harvests" },
            { name: "Iwatama, guardian of the gate", gender: "Any", fit: "Stone spirit at a shrine entrance" },
        ],
        faqs: [invented, freeToUse, {
            q: "What does '-hime' or '-hiko' mean?",
            a: "'Hime' means princess and 'hiko' is an old word often used for princes or male deities. Both appear in many traditional names.",
        }],
    },
    {
        slug: "oni-names",
        name: "Oni",
        category: "gods",
        title: "Oni Name Generator",
        metaDescription:
            "Generate oni names for Japanese ogres, demons and yokai villains. Fierce names with titles for games, anime-inspired stories and RPGs.",
        intro:
            "Fierce names for oni, the horned ogres of Japanese folklore, with titles that tell you which mountain to avoid.",
        names: {
            neutral: {
                prefixes: ["Aka", "Ao", "Kuro", "Gora", "Shuten", "Ibara", "Tetsu", "Ura", "Oni", "Kiba", "Ikazu", "Kana"],
                suffixes: ["maru", "do", "gami", "zaemon", "kiri", "baki", "goro", "shiki", "kuma", "zuchi", "doji", "kage"],
            },
        },
        epithets: [
            "of Mount Oe", "the Red Oni", "the Blue Oni", "the Iron Club", "of the Burning Gate",
            "the Child-Eater", "of the Seven Horns", "the Laughing",
        ],
        sections: [
            {
                heading: "What are oni?",
                body: [
                    "Oni are ogre-like demons from Japanese folklore, often shown with horns, wild hair, red or blue skin and an iron club (kanabō). Some legends cast them as monsters to be slain; others make them protectors or even tragic figures.",
                    "Oni names in this generator mix colour words like 'aka' (red), 'ao' (blue) and 'kuro' (black) with endings common in legendary names, such as '-maru' and '-doji'.",
                ],
            },
        ],
        examples: [
            { name: "Akamaru the Red Oni", gender: "Any", fit: "Brutish oni guarding a mountain pass" },
            { name: "Kurogami of the Seven Horns", gender: "Any", fit: "Oni warlord" },
            { name: "Aokiba", gender: "Any", fit: "Oni who regrets his past" },
            { name: "Tetsugoro the Iron Club", gender: "Any", fit: "Oni blacksmith" },
            { name: "Urakage the Laughing", gender: "Any", fit: "Trickster oni of the crossroads" },
        ],
        faqs: [
            {
                q: "Are oni demons or ogres?",
                a: "Both words are used in English. Oni are closest to ogres or demons from Western folklore, but they have their own distinct legends.",
            },
            freeToUse,
            {
                q: "Can I use these for yokai too?",
                a: "Many of these names work for other yokai, especially fierce ones. Swap the title to fit your creature.",
            },
        ],
    },
];
