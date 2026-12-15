import type { Generator } from "../types";

export const classes: Generator[] = [
    {
        slug: "druid-names",
        name: "Druid",
        category: "classes",
        title: "Druid Name Generator",
        metaDescription:
            "Generate druid names for DnD 5e, Pathfinder and fantasy stories. Earthy Celtic-style first names, grove titles and nature epithets, free and unlimited.",
        intro:
            "Earthy, old-sounding names for circle druids, grove wardens and wild-shapers. Each name is built from Celtic-flavoured sounds, and some arrive with a title earned in the wild.",
        names: {
            male: {
                prefixes: ["Bran", "Cael", "Dagh", "Fearn", "Lorc", "Mael", "Oisc", "Ruadh", "Tadhg", "Cuan", "Drest", "Gwyd", "Ifor", "Ronan", "Seig", "Corm"],
                suffixes: ["agh", "an", "ach", "wyn", "dor", "mhor", "ric", "ell", "nan", "ion", "ard", "lach"],
            },
            female: {
                prefixes: ["Aer", "Brig", "Ceri", "Eira", "Fionn", "Gwen", "Morw", "Niam", "Rhia", "Saoi", "Tegw", "Una", "Bláth", "Lusa"],
                suffixes: ["wen", "ith", "a", "eth", "lyn", "mhara", "ne", "ail", "rid", "ghan", "nait", "id"],
            },
        },
        epithets: [
            "of the Oak", "Thornwalker", "the Green", "of the Hollow Stone", "Mistcaller", "Ashgrove", "the Wild",
            "of the Silver Birch", "Rootbinder", "Stagheart", "of the Ninth Circle", "Moonwell", "the Fernsworn", "Bramblecloak",
        ],
        sections: [
            {
                heading: "Who were the druids?",
                body: [
                    "The historical druids were the learned class of the Iron Age Celts in Gaul and the British Isles. They acted as priests, judges, teachers and keepers of law and memory. They committed their knowledge to memory rather than to writing, so most of what we know comes from Roman and later Irish and Welsh sources, which mixes record with legend.",
                    "Fantasy took that mystery and ran with it. The modern druid, from tabletop games to video games, is a guardian of nature who draws power from the land, speaks with beasts and may take their shape. A good druid name should feel like it belongs to that world: old, rooted and a little wild.",
                ],
            },
            {
                heading: "How these druid names are made",
                body: [
                    "This generator joins a first syllable and an ending drawn from the sound of Irish, Scottish Gaelic and Welsh names: soft consonant clusters like 'dh', 'mh' and 'gh', and endings like -wen, -wyn, -agh and -ith. The results are not historical names. They are new names that sound like they could be.",
                    "About one name in three also gets a druidic title, such as 'of the Oak' or 'Thornwalker'. Many druid circles in fiction grant names on initiation or after a deed in the wild, so a title is an easy way to hint at a character's history.",
                ],
            },
            {
                heading: "Tips for choosing a druid name",
                body: [
                    "Match the name to your druid's circle. A Circle of the Moon shapeshifter suits a blunt, beastly title like 'Stagheart', while a Circle of the Land scholar suits a quieter place-name such as 'of the Hollow Stone'.",
                    "Say it out loud at the table. Names with many silent letters look great on a character sheet but slow down play. If you love a spelling like 'Tadhg', tell your group it is said 'Tige' (rhymes with 'tiger' without the r).",
                ],
            },
        ],
        examples: [
            { name: "Fearnach of the Oak", gender: "Male", fit: "Elder of a forest circle, keeper of old rites" },
            { name: "Eiralyn", gender: "Female", fit: "Young healer who speaks with birds" },
            { name: "Lorcan Mistcaller", gender: "Male", fit: "Weather-witch druid of the coastal cliffs" },
            { name: "Morwith", gender: "Female", fit: "Circle of Spores druid tending a fungal grove" },
            { name: "Drestdor", gender: "Male", fit: "Hermit who guards a standing-stone ring" },
            { name: "Rhiamhara Stagheart", gender: "Female", fit: "Moon druid who prefers antlers to arguments" },
            { name: "Cuanagh", gender: "Male", fit: "Wandering druid of rivers and fords" },
            { name: "Saoinait", gender: "Female", fit: "Archdruid's apprentice with a secret past" },
        ],
        faqs: [
            {
                q: "What is a good druid name for DnD 5e?",
                a: "Choose a name that hints at your circle and background. Celtic-style first names (like Cuanagh or Eiralyn) with an optional nature title (like Thornwalker) fit most campaigns. Press Generate until a name matches your character's personality.",
            },
            {
                q: "Are these real Celtic names?",
                a: "No. They are invented names built from sounds common in Irish, Scottish Gaelic and Welsh. That keeps them fresh for fiction and games, but check a real dictionary if you need a name with a specific historical meaning.",
            },
            {
                q: "Can druids be any race?",
                a: "In most fantasy settings, yes. If your druid is an elf, dwarf or other race, try mixing a name from that race's generator with a druid title from this one, for example an elven first name with 'of the Silver Birch'.",
            },
            {
                q: "Can I use these names in my book or game?",
                a: "Yes. The names are generated at random and are free to use in novels, campaigns, games and streams. No credit is required.",
            },
            {
                q: "How do I get only male or female druid names?",
                a: "Use the Random, Male and Female buttons above the generator, then press Generate. Each click gives 12 new names.",
            },
        ],
    },
    {
        slug: "wizard-names",
        name: "Wizard",
        category: "classes",
        title: "Wizard Name Generator",
        metaDescription:
            "Generate wizard names with grand titles for DnD, Pathfinder and fantasy fiction. Scholarly, arcane-sounding names, free and unlimited.",
        intro:
            "Grand, scholarly names for tower-dwelling archmages, academy graduates and spellbook hoarders, often with a title to match their reputation.",
        names: {
            male: {
                prefixes: ["Alder", "Bel", "Cor", "Eld", "Ferr", "Hald", "Ignat", "Mor", "Ozz", "Quill", "Thad", "Vor", "Zeb", "Aust"],
                suffixes: ["amir", "ebrand", "ius", "ric", "dane", "win", "abus", "eon", "ander", "ovan", "imus", "en"],
            },
            female: {
                prefixes: ["Alv", "Bris", "Cass", "Eleth", "Imm", "Liss", "Mira", "Ond", "Sab", "Tess", "Vey", "Yrs"],
                suffixes: ["andra", "ea", "ira", "ith", "ophine", "elle", "ara", "ida", "wyn", "ina", "abel", "iel"],
            },
        },
        epithets: [
            "the Grey", "of the Seventh Tower", "Starwright", "the Unbound", "Inkfinger", "the Learned", "of the Azure Circle",
            "Runekeeper", "the Twice-Burned", "Candlewise", "the Patient", "of Hollowmere",
        ],
        sections: [
            {
                heading: "What makes a wizard name work",
                body: [
                    "Wizards are scholars before they are warriors. Their names in fantasy tend to be long, Latin- or Greek-flavoured and slightly old-fashioned, the kind of name that looks good written in gold on the spine of a spellbook.",
                    "Titles matter too. A wizard is often known by a colour, a tower, a school of magic or a famous accident. This generator adds such a title to roughly one name in three.",
                ],
            },
            {
                heading: "Using wizard names in your game",
                body: [
                    "For a player character, pick a short form your table can say quickly, such as 'Alder' from 'Alderamir'. For an ancient non-player archmage, use the full name and title to signal power before the wizard says a word.",
                    "Pair the title with the school of magic: 'Starwright' for a diviner, 'the Twice-Burned' for an evoker, 'Inkfinger' for a scribe.",
                ],
            },
        ],
        examples: [
            { name: "Alderamir the Grey", gender: "Male", fit: "Retired adventurer and reluctant mentor" },
            { name: "Elethira", gender: "Female", fit: "Academy prodigy specialising in illusion" },
            { name: "Thadeon Inkfinger", gender: "Male", fit: "Royal archivist with forbidden notes" },
            { name: "Veyophine of Hollowmere", gender: "Female", fit: "Necromancer of a drowned town" },
            { name: "Quillabus", gender: "Male", fit: "Comic-relief alchemist" },
        ],
        faqs: [
            {
                q: "What is a good name for a DnD wizard?",
                a: "A two- or three-syllable name with a Latin or Greek feel, plus an optional title tied to your school of magic. Generate a few lists and shortlist the names that are easy to say aloud.",
            },
            {
                q: "How do I make a wizard name sound powerful?",
                a: "Add a title. 'Corwin' is a name; 'Corwin of the Seventh Tower' is a legend. Titles that mention places, colours or deeds work best.",
            },
            {
                q: "Are these names free to use?",
                a: "Yes, use them in campaigns, books and games without credit.",
            },
        ],
    },
    {
        slug: "mage-names",
        name: "Mage",
        category: "classes",
        title: "Mage Name Generator",
        metaDescription:
            "Generate mage names for sorcerers, warlocks and battle-casters. Sleek, arcane fantasy names for RPGs and stories, free and unlimited.",
        intro:
            "Sharp, arcane names for battle-mages, sorcerers and warlocks: shorter and more dangerous-sounding than a wizard's.",
        names: {
            male: {
                prefixes: ["Az", "Kael", "Vex", "Dra", "Ser", "Mal", "Zyr", "Ith", "Rhov", "Cael", "Nyx", "Ves"],
                suffixes: ["ion", "ar", "eth", "is", "oren", "ix", "an", "us", "irr", "ael", "on", "ek"],
            },
            female: {
                prefixes: ["Ael", "Syl", "Vae", "Lyr", "Nys", "Ser", "Zae", "Iss", "Riv", "Mor", "Kyr", "Thal"],
                suffixes: ["ara", "is", "eth", "ia", "ys", "ane", "ira", "elle", "yn", "essa", "ix", "a"],
            },
        },
        epithets: ["Flameborn", "the Voidtouched", "Stormcaller", "of the Ember Court", "Hexblade", "the Bright", "Spellbreaker"],
        sections: [
            {
                heading: "Mage, wizard, sorcerer: does the name change?",
                body: [
                    "In many games 'mage' is a broad word for anyone who casts spells, but it often suggests someone who uses magic as a weapon. Mage names are usually shorter and harder than wizard names, with sounds like 'x', 'z', 'v' and 'k'.",
                    "Use this generator for sorcerers born with power, warlocks bound to a patron, and battle-mages on the front line. For bookish scholars, try the wizard generator instead.",
                ],
            },
            {
                heading: "Building a mage's identity",
                body: [
                    "Let the element or source of power shape the title. Fire mages suit 'Flameborn'; mages touched by darkness suit 'the Voidtouched'. A name without a title can suggest a mage who is still unknown, or who hides what they are.",
                ],
            },
        ],
        examples: [
            { name: "Kaelion Stormcaller", gender: "Male", fit: "Battle-mage of a mercenary company" },
            { name: "Nysira", gender: "Female", fit: "Sorcerer with a draconic bloodline" },
            { name: "Vexar", gender: "Male", fit: "Warlock bound to a fiend" },
            { name: "Lyrelle the Bright", gender: "Female", fit: "Healer-mage of a temple order" },
            { name: "Zaeys", gender: "Female", fit: "Street sorcerer with wild magic" },
        ],
        faqs: [
            {
                q: "What's the difference between this and the wizard generator?",
                a: "Wizard names are longer and scholarly. Mage names are shorter and sharper, suited to sorcerers, warlocks and combat casters.",
            },
            {
                q: "Can I use these for a warlock or sorcerer?",
                a: "Yes. The sounds were chosen to fit any arcane class that uses magic as a weapon.",
            },
            {
                q: "How many names do I get per click?",
                a: "Twelve new names each time you press Generate.",
            },
        ],
    },
    {
        slug: "witch-names",
        name: "Witch",
        category: "classes",
        title: "Witch Name Generator",
        metaDescription:
            "Generate witch names for hedge witches, covens and dark sorceresses. Folkloric first names with witchy surnames, free for stories and games.",
        intro:
            "Folkloric names for hedge witches, swamp crones and coven leaders, each with a family name that smells of herbs, smoke or bog water.",
        names: {
            female: {
                prefixes: ["Agn", "Bell", "Ebb", "Griz", "Hett", "Mab", "Morg", "Nell", "Ros", "Sabb", "Tans", "Wyn", "Ysol", "Corv"],
                suffixes: ["a", "adonna", "ie", "elda", "y", "ana", "ith", "ora", "ette", "elle", "ina", "il"],
            },
            male: {
                prefixes: ["Ambr", "Corb", "Grim", "Hob", "Jask", "Mord", "Silas", "Tob", "Wend", "Ezek"],
                suffixes: ["ose", "in", "ald", "son", "er", "ecai", "ias", "ell", "iel", "ard"],
            },
        },
        surnames: {
            prefixes: ["Black", "Hemlock", "Night", "Bram", "Crow", "Moss", "Toad", "Thistle", "Grave", "Wither", "Rook", "Elder"],
            suffixes: ["thorn", "wood", "shade", "well", "moor", "bottom", "briar", "brook", "mantle", "wick", "hollow", "root"],
        },
        sections: [
            {
                heading: "The folklore behind witch names",
                body: [
                    "European folklore is full of cunning folk, wise women and village witches who were known by a plain first name and a nickname tied to where they lived or what they did. Fantasy witches keep that homely, slightly sinister feel.",
                    "This generator pairs an old-fashioned first name, many of them classic pet forms like 'Nell' or 'Hettie', with a compound surname built from plants, birds and dark places.",
                ],
            },
            {
                heading: "Choosing a name for your witch",
                body: [
                    "A gentle hedge witch might be 'Rosie Mosswell'; a feared swamp witch, 'Grizelda Gravemoor'. Let the surname do the storytelling. Male witches, warlocks and cunning men are included too: switch to Male.",
                ],
            },
        ],
        examples: [
            { name: "Nellie Thistlebrook", gender: "Female", fit: "Village herbalist who knows everyone's secrets" },
            { name: "Morgana Blackthorn", gender: "Female", fit: "Coven leader with a long memory" },
            { name: "Hob Toadbottom", gender: "Male", fit: "Bog-dwelling cunning man" },
            { name: "Sabbith Rookhollow", gender: "Female", fit: "Witch who keeps a parliament of crows" },
            { name: "Ezekiel Gravewick", gender: "Male", fit: "Grave-tender who hears the dead" },
        ],
        faqs: [
            {
                q: "Does this generator make male witch names?",
                a: "Yes. Select Male for names that suit warlocks, cunning men and male witches.",
            },
            {
                q: "Are these names good for a coven?",
                a: "Yes. Generate a few lists and give each coven member the same surname, or a surname from the same theme, such as birds or plants.",
            },
            {
                q: "Are the names free to use?",
                a: "Yes, for books, games, Halloween parties and anything else.",
            },
        ],
    },
    {
        slug: "knight-names",
        name: "Knight",
        category: "classes",
        title: "Knight Name Generator",
        metaDescription:
            "Generate knight names with titles and family names for paladins, crusaders and chivalric heroes. Medieval-style names, free and unlimited.",
        intro:
            "Noble names for paladins, sworn swords and wandering knights: a medieval given name, a house name, and sometimes a title earned in battle.",
        names: {
            male: {
                prefixes: ["Ald", "Ber", "Ced", "Ed", "Gal", "Gar", "Lanc", "Os", "Per", "Rol", "Tris", "Wil"],
                suffixes: ["ric", "tram", "win", "mund", "ahad", "eth", "elot", "bert", "ival", "and", "tan", "helm"],
            },
            female: {
                prefixes: ["Adel", "Bri", "Cel", "Elean", "Gwen", "Isol", "Jeh", "Mat", "Ros", "Syb", "Ys", "Ermen"],
                suffixes: ["ine", "enne", "ia", "ora", "ith", "de", "anne", "ilda", "amund", "elle", "ault", "garde"],
            },
        },
        surnames: {
            prefixes: ["Ash", "Iron", "Lion", "Raven", "Silver", "Stone", "Thorn", "Wolf", "Gold", "Black", "Oak", "Storm"],
            suffixes: ["ford", "crest", "vale", "mere", "helm", "gard", "wood", "ridge", "shield", "wick", "bourne", "brand"],
        },
        epithets: ["the Bold", "the Just", "of the White Rose", "the Unbroken", "Oathkeeper", "the Lionhearted"],
        sections: [
            {
                heading: "Knightly names in history and legend",
                body: [
                    "Medieval knights were usually known by a given name and the land or house they came from, which is why so many surnames come from places. Legendary knights from the Arthurian romances added a reputation on top: the Good, the Bold, the Knight of the Lion.",
                    "This generator follows the same pattern: a medieval-style given name, a house name built from heraldic words like 'Lion', 'Iron' and 'Silver', and, about a third of the time, an epithet.",
                ],
            },
            {
                heading: "Making the name fit the oath",
                body: [
                    "Paladins and holy knights suit virtuous titles like 'the Just'. Fallen or mercenary knights suit darker house names like 'Blackmere'. If your knight has a heraldic beast on their shield, choose a house name that matches it.",
                ],
            },
        ],
        examples: [
            { name: "Galwin Lioncrest the Bold", gender: "Male", fit: "Champion of a tourney circuit" },
            { name: "Isolde Ironvale", gender: "Female", fit: "Shield-maiden of a border keep" },
            { name: "Tristram Ravenmere", gender: "Male", fit: "Knight exiled for a broken vow" },
            { name: "Ermengarde Silverhelm", gender: "Female", fit: "Paladin of a sun goddess" },
            { name: "Osbert Stonebourne", gender: "Male", fit: "Grizzled castellan" },
        ],
        faqs: [
            {
                q: "Can I use these for a paladin?",
                a: "Yes. Pair the name with a virtuous title like 'the Just' or 'Oathkeeper' to match your paladin's oath.",
            },
            {
                q: "Do knights need a surname?",
                a: "Not always, but a house or place name makes a knight feel rooted in the world. This generator always includes one.",
            },
            {
                q: "Are these names historically accurate?",
                a: "They are inspired by medieval names but invented, so they fit fantasy settings without copying real people.",
            },
        ],
    },
    {
        slug: "samurai-names",
        name: "Samurai",
        category: "classes",
        title: "Samurai Name Generator",
        metaDescription:
            "Generate Japanese-style samurai names with clan names for games, anime-inspired stories and RPGs. Free and unlimited.",
        intro:
            "Japanese-style names for samurai, ronin and onna-musha, written family name first as was the custom.",
        names: {
            male: {
                prefixes: ["Taka", "Nobu", "Masa", "Kage", "Yoshi", "Hide", "Kazu", "Tomo", "Haru", "Shige", "Toshi", "Mune"],
                suffixes: ["tora", "nori", "mune", "tsugu", "hiro", "taka", "yuki", "masa", "naga", "katsu", "shige", "tada"],
            },
            female: {
                prefixes: ["Tomo", "Haru", "Chiyo", "Masa", "Aki", "Fuji", "Kiku", "Sada", "Yae", "Tsuru", "Ine", "Sen"],
                suffixes: ["e", "ko", "no", "ri", "ka", "yo", "hime", "mi", "ne", "e", "ko", "ha"],
            },
        },
        sections: [
            {
                heading: "How samurai names are structured",
                body: [
                    "In Japan the family name comes first. A samurai would be introduced as their clan or family name followed by their given name. Historical samurai also changed names when they came of age, entered a lord's service or retired, so a character may have more than one.",
                    "This generator builds given names from common two-part Japanese name elements, such as 'Nobu' and 'naga'. Put your character's clan name in front, as in 'Mori Kagetora', to introduce them the traditional way.",
                ],
            },
            {
                heading: "A note on respect",
                body: [
                    "These are generated names for fiction and games. They are made from real name elements, so some combinations will be real names belonging to real families. That is normal, but avoid naming villains after well-known historical figures by accident.",
                ],
            },
        ],
        examples: [
            { name: "Kagetora", gender: "Male", fit: "Ronin who sells his sword to villages" },
            { name: "Tomoe", gender: "Female", fit: "Onna-musha leading a mountain garrison" },
            { name: "Nobunori", gender: "Male", fit: "Young retainer eager to prove himself" },
            { name: "Kikuhime", gender: "Female", fit: "Daimyo's daughter with a hidden blade" },
            { name: "Shigetada", gender: "Male", fit: "Old swordmaster who has outlived his lord" },
        ],
        faqs: [
            {
                q: "Why are the names written given name only?",
                a: "Each result is a given name. Add a clan name of your choosing in front of it, as samurai were introduced family name first.",
            },
            {
                q: "Can I use this for female samurai?",
                a: "Yes. Select Female for names suited to onna-musha and noblewomen.",
            },
            {
                q: "Are these real Japanese names?",
                a: "They are built from real Japanese name elements, so many will be real or plausible names. They are meant for fiction and games.",
            },
        ],
    },
    {
        slug: "royal-names",
        name: "Royal",
        category: "classes",
        title: "Royal Name Generator",
        metaDescription:
            "Generate royal names for kings, queens, princes and princesses with regnal numbers and titles. Fantasy royalty names, free and unlimited.",
        intro:
            "Stately names for monarchs and heirs, complete with regnal numbers and the kind of titles chroniclers love.",
        names: {
            male: {
                prefixes: ["Alar", "Cas", "Ed", "Hal", "Leo", "Maxim", "Orl", "Reyn", "Theod", "Val", "Aur", "Dor"],
                suffixes: ["ic", "imir", "mund", "dric", "pold", "ian", "and", "ard", "oric", "erian", "elius", "ian"],
            },
            female: {
                prefixes: ["Adel", "Cath", "Elis", "Gen", "Isab", "Mar", "Ottil", "Rosal", "Seraph", "Vict", "Aur", "Ely"],
                suffixes: ["aide", "erine", "abeth", "evieve", "ella", "ianne", "ie", "ind", "ina", "oria", "elia", "sande"],
            },
        },
        epithets: [
            "II", "III", "IV", "V", "VII", "the Great", "the Fair", "the Unready", "the Peacemaker", "the Lion",
            "the Pious", "the Golden", "the Young", "the Wise",
        ],
        sections: [
            {
                heading: "What gives a name a royal ring",
                body: [
                    "Royal names tend to be classic, long and repeated down the generations, which is why regnal numbers exist. Many monarchs are also remembered by a nickname given by their people or historians, flattering or otherwise.",
                    "This generator creates classic-sounding given names and often adds a regnal number or a chronicler's nickname, so you can build a whole dynasty quickly.",
                ],
            },
            {
                heading: "Building a dynasty",
                body: [
                    "Generate several lists and pick names that share a first syllable, such as Aurelius, Aurand and Aurelia, to make a royal family feel related. Reuse a name with a higher number for the next generation.",
                ],
            },
        ],
        examples: [
            { name: "Theodoric IV", gender: "Male", fit: "Aging king with too many heirs" },
            { name: "Seraphina the Fair", gender: "Female", fit: "Beloved queen and secret spymaster" },
            { name: "Valerian the Unready", gender: "Male", fit: "Prince crowned too soon" },
            { name: "Ottilie", gender: "Female", fit: "Youngest princess who refuses to marry" },
            { name: "Reynard the Lion", gender: "Male", fit: "Warrior-king of a young realm" },
        ],
        faqs: [
            {
                q: "How do regnal numbers work?",
                a: "A monarch gets a number when they share a name with an earlier ruler of the same realm: the second is II, the third III, and so on.",
            },
            {
                q: "Can I make names for princes and princesses?",
                a: "Yes. Use the names without a number for heirs, and add a title like 'Prince' or 'Princess' in front.",
            },
            {
                q: "Are these names free to use?",
                a: "Yes, for any story, game or campaign.",
            },
        ],
    },
    {
        slug: "pirate-names",
        name: "Pirate",
        category: "classes",
        title: "Pirate Name Generator",
        metaDescription:
            "Generate pirate names with nicknames for captains, crews and swashbucklers. Fun, salty names for games and stories, free and unlimited.",
        intro:
            "Salty names for captains, quartermasters and deckhands, each with the kind of nickname you only earn at sea.",
        names: {
            male: {
                prefixes: ["Barth", "Cal", "Ed", "Finn", "Hob", "Jack", "Mor", "Ned", "Rack", "Silas", "Tom", "Will"],
                suffixes: ["olomew", "ico", "ward", "egan", "son", "ie", "gan", "dy", "ham", "ley", "ias", "ett"],
            },
            female: {
                prefixes: ["Ann", "Bess", "Grace", "Jen", "Mar", "Moll", "Nan", "Ros", "Sad", "Mad", "Kit", "Tess"],
                suffixes: ["e", "ie", "y", "ny", "ella", "ia", "a", "ette", "ine", "lyn", "ra", "ina"],
            },
        },
        epithets: [
            "Blackwater", "One-Eye", "the Red", "Saltbones", "Gunpowder", "Deadlight", "Rum-Runner", "Stormjaw",
            "Two-Knives", "the Drowned", "Barnacle", "Ironhook", "Cutlass", "the Grinning", "Bilgewater",
        ],
        sections: [
            {
                heading: "Pirate names and their nicknames",
                body: [
                    "Real pirates of the 17th and 18th centuries often sailed under nicknames that made them easy to remember, and to fear. Many were taken from a striking feature, a weapon or a reputation.",
                    "This generator pairs an everyday name of the period with a nickname in that tradition. Not every name gets one, because not every sailor earned one.",
                ],
            },
            {
                heading: "Naming your whole crew",
                body: [
                    "Captains deserve the most frightening nicknames. Cooks, surgeons and cabin boys can have funnier ones. Generate a few lists and assign them by role.",
                ],
            },
        ],
        examples: [
            { name: "Bartholomew Stormjaw", gender: "Male", fit: "Captain of a stolen navy frigate" },
            { name: "Grace One-Eye", gender: "Female", fit: "Quartermaster who never misses a count" },
            { name: "Neddy Barnacle", gender: "Male", fit: "Cabin boy with big dreams" },
            { name: "Mollie the Red", gender: "Female", fit: "Pirate queen of the southern isles" },
            { name: "Silas Deadlight", gender: "Male", fit: "Navigator who reads the stars and lies" },
        ],
        faqs: [
            {
                q: "Can I make a pirate name for a party or costume?",
                a: "Of course. Generate a list and pick the nickname that suits your costume.",
            },
            {
                q: "Are there female pirate names?",
                a: "Yes. Select Female. Female pirates sailed in history too.",
            },
            {
                q: "Are the names free to use?",
                a: "Yes, for games, books and parties.",
            },
        ],
    },
];
