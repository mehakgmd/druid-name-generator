import type { Generator } from "../types";
import { faqDnd, faqFree } from "./helpers";

export const dnd: Generator[] = [
    {
        slug: "dnd-tiefling-names",
        name: "DnD Tiefling",
        category: "dnd",
        title: "DnD Tiefling Name Generator",
        metaDescription: "Generate tiefling names for DnD 5e: infernal-sounding names and virtue names for warlocks, rogues and sorcerers. Free and unlimited.",
        intro: "Infernal birth names and chosen virtue names for tieflings, the fiend-touched wanderers of every DnD party.",
        names: {
            male: {
                prefixes: ["Ash", "Bel", "Cor", "Dra", "Hes", "Kael", "Mal", "Nyx", "Sar", "Vel", "Xer", "Zeph"],
                suffixes: ["akos", "eron", "ius", "aros", "ion", "ek", "ith", "oth", "amon", "ax", "erus", "iel"],
            },
            female: {
                prefixes: ["Ari", "Bel", "Cyn", "Dae", "Ise", "Lil", "Mae", "Nys", "Rhe", "Sev", "Vey", "Zan"],
                suffixes: ["ssa", "ra", "lia", "ka", "ira", "eia", "thea", "ris", "ne", "ona", "issa", "yn"],
            },
        },
        epithets: ["Mercy", "Silence", "Ash", "Lament", "Reverie", "Ember", "Riddle", "Temperance", "Vigil", "Wander", "Solace", "Defiance", "Patience", "Whisper"],
        sections: [
            {
                heading: "Two kinds of tiefling name",
                body: [
                    "Tieflings carry the mark of a fiendish bloodline, and their names often show it. Many are given names with an infernal ring, inspired by old Mediterranean and abyssal-sounding roots: lots of k, r and s sounds and endings like -os, -ia and -akas.",
                    "Others reject that heritage and choose a 'virtue name', a single word for a hope, a mood or an idea, such as Mercy, Lament or Reverie. This generator gives you both: some names come with a virtue name you can use as a nickname or as the character's whole name.",
                ],
            },
            {
                heading: "Picking the right name",
                body: [
                    "A virtue name says a lot about how a tiefling sees the world. A cheerful bard might call herself Reverie; a bitter warlock might go by Defiance. If your character hides their infernal birth name, that secret can be a great story beat.",
                ],
            },
        ],
        examples: [
            { name: "Malakos Ember", gender: "Male", fit: "Warlock bound to an archdevil" },
            { name: "Nysthea", gender: "Female", fit: "Sorcerer who hates her bloodline" },
            { name: "Kaeleron Lament", gender: "Male", fit: "Gloomy bard with a beautiful voice" },
            { name: "Sevra Solace", gender: "Female", fit: "Cleric determined to prove everyone wrong" },
        ],
        faqs: [
            faqDnd("tiefling"),
            { q: "What is a tiefling virtue name?", a: "A name chosen by the tiefling, usually one word for a concept like Mercy, Vigil or Silence. It often replaces their birth name." },
            faqFree(),
        ],
    },
    {
        slug: "dnd-dragonborn-names",
        name: "DnD Dragonborn",
        category: "dnd",
        title: "DnD Dragonborn Name Generator",
        metaDescription: "Generate dragonborn names with clan names for DnD 5e paladins, sorcerers and fighters. Draconic, powerful names, free and unlimited.",
        intro: "Rumbling draconic names for dragonborn, always with the clan name they would put before their own.",
        names: {
            male: {
                prefixes: ["Ard", "Bhal", "Drak", "Ghor", "Hask", "Kur", "Mor", "Nar", "Rhas", "Surr", "Tor", "Vor"],
                suffixes: ["esh", "akar", "jan", "uth", "rax", "ohr", "ain", "ekh", "ul", "ash", "ir", "oth"],
            },
            female: {
                prefixes: ["Ash", "Bhar", "Dhar", "Esh", "Hav", "Kesh", "Myr", "Nyr", "Rhis", "Sev", "Thir", "Yas"],
                suffixes: ["ira", "a", "ith", "enna", "ar", "ekka", "ra", "isha", "eth", "ana", "ak", "ra"],
            },
        },
        surnames: {
            prefixes: ["Arak", "Bhor", "Dral", "Esh", "Kar", "Mhor", "Ostr", "Rhaz", "Sith", "Thur", "Vyr", "Zhal"],
            suffixes: ["thendar", "ixar", "kavan", "oriath", "aldrin", "esharr", "umbrex", "ivakar", "nathor", "odrak", "ikhar", "assandor"],
        },
        sections: [
            {
                heading: "Clan comes first",
                body: [
                    "Dragonborn value their clan above almost everything, so a clan name carries more weight than a personal name. Among themselves, many dragonborn introduce themselves clan name first.",
                    "The names here use heavy, guttural sounds drawn from the harsh rhythm of draconic speech: 'rh', 'kh', doubled vowels and hard endings like -ash, -arr and -jit.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "Childhood nicknames are common among dragonborn and are often used affectionately by friends. If your dragonborn's name is a mouthful, give them a short nickname such as 'Cinder' or 'Bright-Eyes' for the table.",
                ],
            },
        ],
        examples: [
            { name: "Drakesh Arakthendar", gender: "Male", fit: "Paladin sworn to protect his clan" },
            { name: "Rhisira Sithnathor", gender: "Female", fit: "Sorcerer with a silver dragon ancestor" },
            { name: "Torrax Mhorodrak", gender: "Male", fit: "Exile seeking to restore his honour" },
            { name: "Kesheth Zhalikhar", gender: "Female", fit: "Clan champion and gladiator" },
        ],
        faqs: [faqDnd("dragonborn"), { q: "Do dragonborn put their clan name first?", a: "Often, yes, as a sign of respect to the clan. With other races they may use the familiar given name first." }, faqFree()],
    },
    {
        slug: "dnd-human-names",
        name: "DnD Human",
        category: "dnd",
        title: "DnD Human Name Generator",
        metaDescription: "Generate DnD human names from many fantasy cultures, with family names. Great for fighters, rogues and NPCs in 5e. Free and unlimited.",
        intro: "Grounded, believable names for humans in a DnD world: the farmers, guards, nobles and heroes of every realm.",
        names: {
            male: {
                prefixes: ["Ander", "Bram", "Cor", "Dav", "Ev", "Gar", "Hal", "Jor", "Mal", "Os", "Rand", "Ster"],
                suffixes: ["ric", "an", "ed", "in", "ett", "ard", "en", "on", "ias", "orn", "ick", "wen"],
            },
            female: {
                prefixes: ["Amb", "Bett", "Cel", "Dar", "Em", "Jhes", "Kat", "Lin", "Mir", "Ros", "Tess", "Wen"],
                suffixes: ["ra", "ine", "ia", "a", "ele", "ith", "ernin", "ara", "eth", "anne", "ly", "da"],
            },
        },
        surnames: {
            prefixes: ["Ash", "Briar", "Cold", "Dun", "Ever", "Gray", "Holl", "Marsh", "Oak", "Stone", "Thorn", "Wind"],
            suffixes: ["wick", "more", "brook", "hart", "ford", "ley", "lane", "well", "shaw", "croft", "by", "field"],
        },
        sections: [
            {
                heading: "Humans in a DnD world",
                body: [
                    "Humans are the most widespread and varied people in most DnD settings, so their names vary too. A human from a cold northern kingdom sounds nothing like one from a desert city.",
                    "This generator gives classic western-fantasy names: familiar enough to say easily, but just unusual enough to belong in a fantasy world.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "For a human from a specific culture, try our real-world culture generators (such as Arabic, Korean or Welsh) and adjust the spelling a little to make it your world's own.",
                ],
            },
        ],
        examples: [
            { name: "Corric Grayford", gender: "Male", fit: "City watch captain" },
            { name: "Tessith Everhart", gender: "Female", fit: "Rogue with a noble past" },
            { name: "Randen Marshlane", gender: "Male", fit: "Farmer turned fighter" },
            { name: "Mirara Windfield", gender: "Female", fit: "Village healer" },
        ],
        faqs: [faqDnd("human"), { q: "How do I name a lot of NPCs quickly?", a: "Generate a list and assign names as players meet people. Keep the list handy so names stay consistent." }, faqFree()],
    },
    {
        slug: "dnd-elf-names",
        name: "DnD Elf",
        category: "dnd",
        title: "DnD Elf Name Generator",
        metaDescription: "Generate DnD elf names with child names and family names for 5e high elves and wood elves. Free and unlimited elven names.",
        intro: "Adult names and family names for DnD elves, plus the child names they go by before they come of age.",
        names: {
            male: {
                prefixes: ["Ael", "Cal", "Eth", "Fae", "Ith", "Lor", "Mir", "Nae", "Syl", "Tha", "Vae", "Ery"],
                suffixes: ["andor", "ion", "rien", "ilos", "anthir", "aris", "endel", "orin", "ithil", "as", "evar", "adin"],
            },
            female: {
                prefixes: ["Ael", "Cae", "Eli", "Ila", "Lia", "Lyr", "Mae", "Nae", "Sha", "Syl", "Thi", "Yla"],
                suffixes: ["wyn", "anthe", "rielle", "ssa", "ndra", "thiel", "ara", "ielle", "sys", "ora", "lith", "anna"],
            },
        },
        surnames: {
            prefixes: ["Aelth", "Cyr", "Ilar", "Lethe", "Mor", "Nyth", "Sael", "Thal", "Vey", "Orin"],
            suffixes: ["anor", "ivyr", "endel", "astra", "ilion", "aris", "orath", "emar", "ithil", "anthas"],
        },
        sections: [
            {
                heading: "How DnD elves are named",
                body: [
                    "In many DnD settings, elves are considered children until they reach about a century of age, and go by a child name until then. On reaching adulthood they choose an adult name, which may honour a parent or a hero.",
                    "Elven family names are often poetic when translated into Common, such as 'Starflower' or 'Moonwhisper'. This generator keeps them in an elvish style, so you can choose your own translation.",
                ],
            },
            {
                heading: "Tips",
                body: [
                    "If your elf is young, give them a short child name like 'Ara' or 'Val' alongside the adult name from this list. Older elves might insist on their full name and house name.",
                ],
            },
        ],
        examples: [
            { name: "Lorandor Saelendel", gender: "Male", fit: "High elf wizard from an old house" },
            { name: "Shandra Nythastra", gender: "Female", fit: "Wood elf ranger" },
            { name: "Ethion Cyrivyr", gender: "Male", fit: "Charming elven rogue" },
            { name: "Liathiel Ilarorath", gender: "Female", fit: "Cleric of a moon goddess" },
        ],
        faqs: [faqDnd("elf"), { q: "What is an elf child name?", a: "In many DnD settings, young elves use a short child name until adulthood, then choose an adult name." }, faqFree()],
    },
    {
        slug: "dnd-drow-names",
        name: "DnD Drow",
        category: "dnd",
        title: "DnD Drow Name Generator",
        metaDescription: "Generate drow names with noble house names for DnD 5e Underdark campaigns. Sinister dark elf names, free and unlimited.",
        intro: "Sharp, sinister names for the drow of the Underdark, with the noble house names that rule their cities.",
        names: {
            male: {
                prefixes: ["Alak", "Belg", "Ilph", "Jhal", "Kel", "Nal", "Ryl", "Sorn", "Tath", "Vorn", "Zesz", "Ulv"],
                suffixes: ["ar", "os", "rae", "ndar", "vir", "fein", "dorl", "ryn", "zlar", "oth", "ek", "aun"],
            },
            female: {
                prefixes: ["Akor", "Chal", "Dris", "Ilv", "Jhul", "Myr", "Phae", "Quil", "Shyn", "Tal", "Vhae", "Zel"],
                suffixes: ["dra", "inra", "aera", "ara", "ae", "lyl", "zra", "ue", "ndra", "ice", "", "ith"],
            },
        },
        surnames: {
            prefixes: ["Auv", "Dyr", "Ilz", "Hal", "Kryn", "Nyl", "Vos", "Rilz", "Tor", "Vel", "Xan", "Zinz"],
            suffixes: ["ryn", "ana", "lyn", "isen", "lith", "arn", "ra", "vyr", "zza", "", "dra", "ryl"],
        },
        avoid: ["Viconia", "Drizzt", "Jarlaxle", "Zaknafein", "Malice", "Lolth"],
        sections: [
            {
                heading: "Drow naming traditions",
                body: [
                    "Drow society is often ruled by noble houses led by powerful matrons, and a drow's house name decides their place in that cruel hierarchy. Names use hard, hissing sounds and many l, z and th sounds.",
                    "This generator builds a personal name and a house name. Leave off the house name for a drow who was cast out or who fled to the surface.",
                ],
            },
        ],
        examples: [
            { name: "Kelvir Nylarn", gender: "Male", fit: "Weaponmaster of a minor house" },
            { name: "Quilue Vosana", gender: "Female", fit: "Priestess climbing the ranks" },
            { name: "Ulvaun", gender: "Male", fit: "Surface exile hiding his past" },
            { name: "Shyndra Torvyr", gender: "Female", fit: "Matron's ambitious daughter" },
        ],
        faqs: [faqDnd("drow"), { q: "Are drow names the same as dark elf names?", a: "They are close. Our Dark Elf generator suits any setting, while this one is tuned to DnD drow and noble houses." }, faqFree()],
    },
    {
        slug: "dnd-half-elf-names",
        name: "DnD Half-Elf",
        category: "dnd",
        title: "DnD Half-Elf Name Generator",
        metaDescription: "Generate DnD half-elf names that mix elven and human styles, for 5e bards, warlocks and rangers. Free and unlimited.",
        intro: "Names for DnD half-elves, the charming go-betweens who never quite fit either world.",
        names: {
            male: {
                prefixes: ["Aer", "Cal", "Dev", "El", "Fen", "Ian", "Kel", "Lor", "Mar", "Riv", "Tal", "Var"],
                suffixes: ["ic", "andor", "is", "ion", "ric", "an", "ian", "on", "ek", "en", "ith", "as"],
            },
            female: {
                prefixes: ["Ala", "Cyr", "Dae", "Ely", "Ili", "Jen", "Lir", "Mae", "Nes", "Sar", "Ths", "Ves"],
                suffixes: ["ra", "elle", "ia", "a", "anne", "is", "wyn", "eth", "ara", "ine", "ith", "sa"],
            },
        },
        surnames: {
            prefixes: ["Ash", "Brae", "Cor", "Dawn", "Fair", "Hollow", "Morn", "Raven", "Silver", "Thorn"],
            suffixes: ["wood", "brook", "vale", "star", "wind", "ford", "leaf", "crest", "dale", "song"],
        },
        sections: [
            {
                heading: "A name from each side",
                body: [
                    "Half-elves are usually named by whichever parent raised them, and many grow up with an elven name in a human town or a human name among elves. Their names often blend the two: an elven ending on a short human stem.",
                    "This generator does exactly that, and adds a common-tongue surname. Half-elves are famously sociable, so these names are built to be easy to remember.",
                ],
            },
        ],
        examples: [
            { name: "Calandor Ashbrook", gender: "Male", fit: "Silver-tongued bard" },
            { name: "Lirwyn Silverleaf", gender: "Female", fit: "Warlock with a fey patron" },
            { name: "Devion Thornvale", gender: "Male", fit: "Ranger of the borderlands" },
            { name: "Maeara Dawnford", gender: "Female", fit: "Diplomat between two kingdoms" },
        ],
        faqs: [faqDnd("half-elf"), { q: "Should my half-elf have an elven or human name?", a: "Either is fine. Pick whichever side raised your character, or use one of the mixed names here." }, faqFree()],
    },
    {
        slug: "dnd-halfling-names",
        name: "DnD Halfling",
        category: "dnd",
        title: "DnD Halfling Name Generator",
        metaDescription: "Generate DnD halfling names with cheerful family names for 5e rogues, bards and cooks. Free and unlimited.",
        intro: "Cheerful, homely names for DnD halflings, with family names that smell of fresh bread and pipe smoke.",
        names: {
            male: {
                prefixes: ["Bart", "Cob", "Dod", "Fen", "Hal", "Jem", "Lob", "Nib", "Pod", "Tam", "Wil", "Rob"],
                suffixes: ["bo", "by", "kin", "o", "nett", "ry", "wick", "lin", "dle", "son", "mer", "ble"],
            },
            female: {
                prefixes: ["Ann", "Bell", "Daisy", "Fern", "Hetty", "Ivy", "Lil", "Mab", "Pansy", "Rosie", "Tilly", "Wren"],
                suffixes: ["", "", "", "a", "ie", "", "", "", "", "", "", ""],
            },
        },
        surnames: {
            prefixes: ["Apple", "Barley", "Butter", "Clover", "Hearth", "Honey", "Kettle", "Meadow", "Mush", "Pudding", "Quill", "Toad"],
            suffixes: ["bottom", "cup", "dale", "foot", "hill", "lade", "mead", "roll", "stone", "whistle", "wick", "burrow"],
        },
        sections: [
            {
                heading: "Halfling names",
                body: [
                    "Halflings in DnD are warm, practical folk who love good food, family and comfort, and their names reflect it. Given names are short and friendly; family names often describe something homely, such as a hill, a barrel or a leaf.",
                    "Family is everything to halflings, so a family name can tell a whole story: a 'Barleycup' probably brews ale, while a 'Kettlewhistle' is never far from a cup of tea.",
                ],
            },
        ],
        examples: [
            { name: "Pod Kettlewhistle", gender: "Male", fit: "Lucky rogue who never gets caught" },
            { name: "Rosie Applemead", gender: "Female", fit: "Innkeeper with a sharp memory" },
            { name: "Nibkin Hearthstone", gender: "Male", fit: "Clumsy but brave adventurer" },
            { name: "Tilly Honeyburrow", gender: "Female", fit: "Bard who knows every drinking song" },
        ],
        faqs: [faqDnd("halfling"), { q: "What are the two kinds of DnD halfling?", a: "In 5e, the main subraces are lightfoot (sociable, good at hiding) and stout (hardy). Any of these names suit both." }, faqFree()],
    },
    {
        slug: "dnd-half-orc-names",
        name: "DnD Half-Orc",
        category: "dnd",
        title: "DnD Half-Orc Name Generator",
        metaDescription: "Generate DnD half-orc names for 5e barbarians and fighters, from blunt orcish names to softer human-sounding ones. Free and unlimited.",
        intro: "Blunt, strong names for DnD half-orcs, the barbarians, fighters and surprisingly gentle souls with orc blood.",
        names: {
            male: {
                prefixes: ["Brak", "Dorn", "Gash", "Hruk", "Karg", "Murg", "Ozg", "Rusk", "Thog", "Urth", "Vrag", "Zorn"],
                suffixes: ["", "", "", "a", "ar", "ek", "ul", "", "o", "", "ash", ""],
            },
            female: {
                prefixes: ["Agra", "Bruna", "Dashka", "Ghora", "Kesha", "Morga", "Nagra", "Rasha", "Shura", "Tagga", "Ulka", "Varra"],
                suffixes: [""],
            },
        },
        epithets: ["the Gentle", "Skullsplitter", "Tusk", "the Unbowed", "Ironjaw", "the Exile"],
        sections: [
            {
                heading: "Orcish or human?",
                body: [
                    "Half-orcs often take the name that matches the culture they grew up in. One raised among orcs carries a short, harsh orcish name; one raised among humans may have an ordinary human name and feel a stranger among orcs.",
                    "This generator focuses on orcish-style names, short and punchy, and sometimes adds a nickname earned in battle or among friends.",
                ],
            },
        ],
        examples: [
            { name: "Rusk the Unbowed", gender: "Male", fit: "Barbarian with a code of honour" },
            { name: "Shura", gender: "Female", fit: "Monk who left her tribe" },
            { name: "Thog Ironjaw", gender: "Male", fit: "Pit fighter seeking freedom" },
            { name: "Ulka the Gentle", gender: "Female", fit: "Druid who befriends wolves" },
        ],
        faqs: [faqDnd("half-orc"), { q: "Can a half-orc have a human name?", a: "Yes. If your half-orc grew up among humans, try our DnD Human generator instead." }, faqFree()],
    },
    {
        slug: "dnd-dwarf-names",
        avoid: ["Balin", "Durin", "Thorin", "Dwalin", "Gimli", "Dain", "Thrain", "Thror", "Bruenor", "Rurik", "Gimni"],
        name: "DnD Dwarf",
        category: "dnd",
        title: "DnD Dwarf Name Generator",
        metaDescription: "Generate DnD dwarf names with clan names for 5e clerics, fighters and smiths. Sturdy dwarven names, free and unlimited.",
        intro: "Sturdy, hammer-on-anvil names for DnD dwarves, each with a clan name they would defend to the death.",
        names: {
            male: {
                prefixes: ["Bal", "Bor", "Dar", "Dur", "Gim", "Har", "Kor", "Mag", "Rag", "Thal", "Torv", "Ulf"],
                suffixes: ["grim", "rak", "dok", "in", "nar", "ek", "gar", "ni", "rik", "dor", "al", "bek"],
            },
            female: {
                prefixes: ["Ag", "Bel", "Dag", "Ed", "Grun", "Hild", "Ing", "Mor", "Ris", "Sig", "Thy", "Ys"],
                suffixes: ["na", "dis", "run", "ra", "wyn", "a", "grid", "ella", "hild", "ja", "mara", "ka"],
            },
        },
        surnames: {
            prefixes: ["Anvil", "Bronze", "Coal", "Deep", "Gem", "Granite", "Hammer", "Iron", "Mithral", "Rock", "Stone", "Under"],
            suffixes: ["delver", "brow", "fell", "hewer", "mantle", "shield", "grip", "beard", "forge", "born", "vein", "heart"],
        },
        sections: [
            {
                heading: "Clan and craft",
                body: [
                    "Dwarven names in DnD are granted by clan elders and passed down through generations, so the same names appear again and again in a clan's long history. A dwarf's clan name is a matter of honour, and many refer to their craft or deeds: hammers, anvils and fire.",
                    "This generator combines strong given names with clan names that sound like they belong carved over a mountain gate.",
                ],
            },
        ],
        examples: [
            { name: "Kornar Graniteshield", gender: "Male", fit: "Clan warrior sworn to reclaim a lost hold" },
            { name: "Grunhild Coalforge", gender: "Female", fit: "Master smith" },
            { name: "Torvek Ironvein", gender: "Male", fit: "War cleric of the forge god" },
            { name: "Sigrun Deepdelver", gender: "Female", fit: "Mountain guide and brewer" },
        ],
        faqs: [faqDnd("dwarf"), { q: "Do dwarf women have beards?", a: "That depends on your setting. Many fantasy worlds say yes, others do not. It's your call." }, faqFree()],
    },
    {
        slug: "dnd-gnome-names",
        name: "DnD Gnome",
        category: "dnd",
        title: "DnD Gnome Name Generator",
        metaDescription: "Generate DnD gnome names with nicknames and clan names for 5e artificers, wizards and tinkers. Free and unlimited.",
        intro: "Bright, bouncy names for DnD gnomes, with the nicknames they collect like other people collect spoons.",
        names: {
            male: {
                prefixes: ["Bim", "Fizz", "Gob", "Jinx", "Nim", "Pib", "Quib", "Tink", "Wob", "Zan", "Dob", "Fen"],
                suffixes: ["ble", "wick", "nock", "bert", "ly", "dle", "kin", "ter", "bo", "zle", "rick", "sy"],
            },
            female: {
                prefixes: ["Bix", "Dot", "Fen", "Kip", "Lil", "Mim", "Nix", "Pim", "Quin", "Tib", "Wix", "Zib"],
                suffixes: ["sy", "ella", "wick", "bell", "ina", "ette", "sa", "ie", "let", "ny", "ra", "ble"],
            },
        },
        surnames: {
            prefixes: ["Brass", "Cog", "Copper", "Gear", "Glitter", "Gizmo", "Puzzle", "Sprocket", "Tinker", "Whistle", "Spark", "Dazzle"],
            suffixes: ["button", "spring", "wobble", "fuse", "bottom", "top", "wit", "lock", "nose", "pocket", "whirl", "gauge"],
        },
        epithets: ["“Fizzpop”", "“Twotoes”", "“Brightspark”", "“Muddle”", "“Pocketful”", "“Quickwhistle”", "“Bumblecap”", "“Oops”", "“Sootface”", "“Gadget”", "“Tumbles”"],
        sections: [
            {
                heading: "Gnomes love names",
                body: [
                    "Gnomes in DnD are famous for having many names: one from each parent, from the clan elder, from aunts, uncles and friends, plus a string of nicknames. Most gnomes pick one or two to use with outsiders.",
                    "This generator gives a given name, a clan name and sometimes a nickname in quotes. Use them all for a comic introduction scene.",
                ],
            },
        ],
        examples: [
            { name: "Tinkwick Cogspring “Brightspark”", gender: "Male", fit: "Artificer whose inventions mostly work" },
            { name: "Mimsa Puzzlelock", gender: "Female", fit: "Illusionist who loves pranks" },
            { name: "Quibble Gearwobble", gender: "Male", fit: "Tinker running a travelling shop" },
            { name: "Lilette Brassbutton “Oops”", gender: "Female", fit: "Absent-minded scholar" },
        ],
        faqs: [faqDnd("gnome"), { q: "Why do gnomes have so many names?", a: "In many settings every relative and friend gives a gnome a name. They choose which ones to share with outsiders." }, faqFree()],
    },
    {
        slug: "dnd-githyanki-names",
        name: "DnD Githyanki",
        category: "dnd",
        title: "DnD Githyanki Name Generator",
        metaDescription: "Generate githyanki names for DnD 5e: harsh, clipped names for astral raiders and silver sword knights. Free and unlimited.",
        intro: "Harsh, clipped names for githyanki, the astral raiders who ride red dragons and serve a lich-queen.",
        names: {
            male: {
                prefixes: ["Bar", "Dak", "Gith", "Jhe", "Kar", "Lae", "Mur", "Quor", "Ras", "Tor", "Vaz", "Zer"],
                suffixes: ["'zet", "'lar", "rak", "'kin", "zith", "'vak", "rel", "'gor", "nak", "'thun", "'ash", "zek"],
            },
            female: {
                prefixes: ["Aa", "Bel", "Esh", "Kith", "Lez", "Mez", "Nyl", "Qe", "Sir", "Vel", "Yla", "Zai"],
                suffixes: ["'rai", "zara", "'ith", "ka", "'sha", "rith", "'lae", "nyx", "'vyl", "zka", "ira", "'ra"],
            },
        },
        sections: [
            {
                heading: "Githyanki names",
                body: [
                    "Githyanki are a martial people who live in the Astral Plane. They value strength and discipline, and their names are short, hard and often broken by an apostrophe, a sign of the harsh tongue they speak.",
                    "This generator combines clipped syllables with apostrophe-split endings, ideal for knights, raiders and soldiers.",
                ],
            },
        ],
        examples: [
            { name: "Kar'zet", gender: "Male", fit: "Knight hunting mind flayers" },
            { name: "Lezzara", gender: "Female", fit: "Astral raider captain" },
            { name: "Quorrak", gender: "Male", fit: "Deserter who doubts the queen" },
            { name: "Esh'ith", gender: "Female", fit: "Dragon rider" },
        ],
        faqs: [faqDnd("githyanki"), { q: "Why do githyanki names have apostrophes?", a: "The apostrophe suggests a hard stop in their harsh language. Remove it if you prefer." }, faqFree()],
    },
    {
        slug: "dnd-kobold-names",
        name: "DnD Kobold",
        category: "dnd",
        title: "DnD Kobold Name Generator",
        metaDescription: "Generate kobold names for DnD 5e: short, yippy draconic names with job titles. Funny and fearsome, free and unlimited.",
        intro: "Short, yippy names for kobolds, the trap-loving little dragon-worshippers who make up in numbers what they lack in size.",
        names: {
            neutral: {
                prefixes: ["Ark", "Dra", "Ek", "Gik", "Irk", "Kib", "Mek", "Ozz", "Rik", "Snik", "Tak", "Yip"],
                suffixes: ["", "ik", "ak", "ix", "ka", "sik", "nip", "kik", "rek", "zit", "ip", "ok"],
            },
        },
        epithets: ["Trapmaker", "the Shiny-Finder", "Egg-Guard", "the Loud", "Tunnel-Digger", "Dragon-Licker", "Bigtail", "the Clever"],
        sections: [
            {
                heading: "Kobold names",
                body: [
                    "Kobolds are small, reptilian creatures that worship dragons and live in close-knit tunnels. Their names are short and sharp, as if barked out in a hurry, and many kobolds are known by their job in the warren.",
                    "This generator gives a short name and sometimes a proud title. Kobold names are gender-neutral here.",
                ],
            },
        ],
        examples: [
            { name: "Snikik Trapmaker", gender: "Any", fit: "Warren's trap genius" },
            { name: "Meknip", gender: "Any", fit: "Sorcerer with a dragon dream" },
            { name: "Yipzit the Loud", gender: "Any", fit: "Annoying but loyal scout" },
            { name: "Takrek Egg-Guard", gender: "Any", fit: "Protector of the dragon's eggs" },
        ],
        faqs: [faqDnd("kobold"), { q: "Can kobolds be player characters?", a: "Yes, in 5e kobolds are a playable race in several books." }, faqFree()],
    },
    {
        slug: "dnd-aasimar-names",
        name: "DnD Aasimar",
        category: "dnd",
        title: "DnD Aasimar Name Generator",
        metaDescription: "Generate aasimar names for DnD 5e paladins, clerics and celestial-touched heroes. Radiant names, free and unlimited.",
        intro: "Radiant names for aasimar, mortals touched by the heavens and guided by a celestial voice.",
        names: {
            male: {
                prefixes: ["Ael", "Bar", "Cael", "Dar", "Ez", "Gal", "Ith", "Lor", "Mar", "Or", "Sol", "Ter"],
                suffixes: ["ion", "achiel", "um", "iel", "ar", "eus", "orn", "athiel", "on", "amon", "ael", "uel"],
            },
            female: {
                prefixes: ["Ara", "Cel", "Dai", "Eli", "Lia", "Lum", "Ner", "Ora", "Ser", "Sol", "Tha", "Vey"],
                suffixes: ["ia", "estine", "ra", "anna", "iel", "ina", "ielle", "a", "ys", "ara", "ene", "elle"],
            },
        },
        sections: [
            {
                heading: "Celestial echoes",
                body: [
                    "Aasimar are born to human families but carry a spark of the divine. Many receive human names, but some are given, or later take, names that echo the celestial tongue, with bright sounds and endings like -iel and -ion.",
                    "Use these names as a birth name, or as the 'true' name whispered by your aasimar's celestial guide.",
                ],
            },
        ],
        examples: [
            { name: "Solamon", gender: "Male", fit: "Paladin hiding his wings" },
            { name: "Liaestine", gender: "Female", fit: "Cleric guided by visions" },
            { name: "Caeluel", gender: "Male", fit: "Fallen aasimar seeking redemption" },
            { name: "Orara", gender: "Female", fit: "Warlock with a celestial patron" },
        ],
        faqs: [faqDnd("aasimar"), { q: "Do aasimar have human names?", a: "Often, since they are born to human parents. These celestial-style names work well as a second, hidden name." }, faqFree()],
    },
    {
        slug: "dnd-tabaxi-names",
        name: "DnD Tabaxi",
        category: "dnd",
        title: "DnD Tabaxi Name Generator",
        metaDescription: "Generate tabaxi names for DnD 5e: long, poetic cat-folk names with short nicknames. Free and unlimited.",
        intro: "Long, poetic names for tabaxi, the curious cat-folk who chase stories, treasures and anything shiny.",
        names: {
            neutral: {
                prefixes: ["Cloud", "Seven", "Bright", "Two", "Five", "Smoke", "Jade", "Sun", "Rain", "Wind", "Ember", "Moon"],
                suffixes: [" over the Valley", " Lightning Strikes", " Eyes Watching", " Dry Leaves", " Copper Bells", " Under Moonlight", " Shadows Dancing", " Feathers Falling", " Stones Singing", " Rivers Turning", " Tails Twitching", " Lanterns Lit"],
            },
        },
        sections: [
            {
                heading: "How tabaxi names work",
                body: [
                    "Tabaxi in DnD usually have a single long name that describes something: an object, an event or a moment from their past, such as 'Smoke Under Moonlight'. Friends shorten it to a nickname, like 'Smoke'.",
                    "This generator makes these descriptive names. Shorten them to the first word for an easy table nickname.",
                ],
            },
        ],
        examples: [
            { name: "Seven Feathers Falling", gender: "Any", fit: "Rogue who 'finds' things" },
            { name: "Jade Rivers Turning", gender: "Any", fit: "Monk on a pilgrimage" },
            { name: "Ember Lanterns Lit", gender: "Any", fit: "Bard collecting stories" },
            { name: "Cloud over the Valley", gender: "Any", fit: "Ranger of high places" },
        ],
        faqs: [faqDnd("tabaxi"), { q: "What should my tabaxi's nickname be?", a: "Usually the first word or two of the full name, such as 'Smoke' for 'Smoke Under Moonlight'." }, faqFree()],
    },
    {
        slug: "dnd-goliath-names",
        name: "DnD Goliath",
        category: "dnd",
        title: "DnD Goliath Name Generator",
        metaDescription: "Generate goliath names with nicknames and clan names for DnD 5e barbarians and fighters. Free and unlimited.",
        intro: "Mountain-born names for goliaths: a birth name, a nickname earned by deeds, and a clan name.",
        names: {
            neutral: {
                prefixes: ["Ak", "Ber", "Kaa", "Lom", "Mak", "Nar", "Oka", "Rhu", "Tav", "Ulo", "Vek", "Zan"],
                suffixes: ["ani", "ekai", "olo", "athu", "iko", "umai", "enai", "aro", "ithu", "akai", "una", "ega"],
            },
        },
        epithets: ["“Stonefist”", "“Peakrunner”", "“Iceclimber”", "“Goatfriend”", "“Avalanche”", "“Truearm”", "“Snowstrider”", "“Ridgebreaker”", "“Farsight”", "“Oathkeeper”", "“Boulderback”", "“Windreader”"],
        surnames: {
            prefixes: ["Ankara", "Gol", "Kava", "Molu", "Tharo", "Vela", "Ekalo", "Ruma"],
            suffixes: ["thiak", "ganu", "loma", "vani", "keleth", "marau", "tuki", "nara"],
        },
        sections: [
            {
                heading: "Three names for a goliath",
                body: [
                    "Goliaths in DnD carry a birth name, a nickname given by their tribe for a deed or habit, and a clan name. The nickname can change during their life if they do something new and memorable, for better or worse.",
                    "This generator builds a birth name and clan name and often adds a nickname in quotes.",
                ],
            },
        ],
        examples: [
            { name: "Berekai “Avalanche” Golthiak", gender: "Any", fit: "Barbarian who survived a rockslide" },
            { name: "Lomumai Kavaloma", gender: "Any", fit: "Cleric of a mountain spirit" },
            { name: "Vekithu “Farsight” Velavani", gender: "Any", fit: "Ranger and tracker" },
            { name: "Narega Tharotuki", gender: "Any", fit: "Fighter seeking a worthy challenge" },
        ],
        faqs: [faqDnd("goliath"), { q: "Can a goliath's nickname change?", a: "Yes. Goliaths may earn a new nickname after an important deed or a memorable mistake." }, faqFree()],
    },
    {
        slug: "dnd-genasi-names",
        name: "DnD Genasi",
        category: "dnd",
        title: "DnD Genasi Name Generator",
        metaDescription: "Generate genasi names for DnD 5e air, earth, fire and water genasi, with elemental titles. Free and unlimited.",
        intro: "Elemental names for genasi, the planetouched heirs of air, earth, fire and water.",
        names: {
            neutral: {
                prefixes: ["Aer", "Bre", "Cal", "Dus", "Em", "Fla", "Gal", "Ign", "Mar", "Nim", "Pyr", "Ter", "Und", "Zeph"],
                suffixes: ["is", "ra", "ex", "ar", "ber", "ra", "ina", "ia", "en", "bus", "on", "ra", "ine", "yr"],
            },
        },
        epithets: ["of the Rising Wind", "Stoneblood", "Flamehair", "of the Deep Tide", "Stormborn", "Cinderheart", "Wavecaller", "Dustwalker"],
        sections: [
            {
                heading: "Elemental naming",
                body: [
                    "Genasi carry the power of an elemental plane. Some take ordinary names from the culture that raised them, while others choose names that echo their element: airy, flowing names for air and water genasi; hard, crackling ones for earth and fire.",
                    "This generator creates elemental-sounding names and sometimes adds a title that points to the genasi's element.",
                ],
            },
        ],
        examples: [
            { name: "Zephyr of the Rising Wind", gender: "Any", fit: "Air genasi sailor" },
            { name: "Ignex Cinderheart", gender: "Any", fit: "Fire genasi sorcerer" },
            { name: "Undine Wavecaller", gender: "Any", fit: "Water genasi druid" },
            { name: "Terar Stoneblood", gender: "Any", fit: "Earth genasi monk" },
        ],
        faqs: [faqDnd("genasi"), { q: "Which genasi types do these suit?", a: "All four. Pick a title that matches your element, or generate until one fits." }, faqFree()],
    },
    {
        slug: "dnd-aarakocra-names",
        name: "DnD Aarakocra",
        category: "dnd",
        title: "DnD Aarakocra Name Generator",
        metaDescription: "Generate aarakocra names for DnD 5e: whistling, birdlike names for winged rangers and monks. Free and unlimited.",
        intro: "Whistling, birdsong names for aarakocra, the winged folk of high peaks and open skies.",
        names: {
            neutral: {
                prefixes: ["Kree", "Tiik", "Whii", "Rraa", "Klik", "Ssee", "Qirr", "Hiik", "Trrl", "Ekka", "Ooh", "Zrii"],
                suffixes: ["k", "", "ah", "ree", "", "tt", "", "ik", "", "oo", "", "a"],
            },
        },
        sections: [
            {
                heading: "Names like birdsong",
                body: [
                    "Aarakocra speak a language full of whistles, clicks and calls, and their names are hard for ground-dwellers to pronounce. Many tolerate a simplified version from their travelling companions.",
                    "These names use doubled letters and clicking sounds to capture that birdlike quality. Agree a short form at the table if needed.",
                ],
            },
        ],
        examples: [
            { name: "Kreek", gender: "Any", fit: "Scout of a cliff-top aerie" },
            { name: "Whiiree", gender: "Any", fit: "Monk of the wind" },
            { name: "Tiikik", gender: "Any", fit: "Messenger between mountain tribes" },
            { name: "Qirroo", gender: "Any", fit: "Ranger who hates being indoors" },
        ],
        faqs: [faqDnd("aarakocra"), { q: "How do I pronounce aarakocra names?", a: "Roughly as written, with clicks and whistles. Most aarakocra are fine with a simplified version." }, faqFree()],
    },
    {
        slug: "dnd-firbolg-names",
        name: "DnD Firbolg",
        category: "dnd",
        title: "DnD Firbolg Name Generator",
        metaDescription: "Generate firbolg names for DnD 5e druids and rangers: gentle, Celtic-flavoured forest names. Free and unlimited.",
        intro: "Gentle, earthy names for firbolgs, the shy forest giants who tend the woods and hide from the world.",
        names: {
            male: {
                prefixes: ["Aed", "Bran", "Dag", "Eog", "Fin", "Gwen", "Lor", "Mor", "Ruad", "Teag", "Torm", "Ul"],
                suffixes: ["an", "dal", "hal", "mor", "bar", "eth", "ach", "ric", "un", "ard", "en", "oth"],
            },
            female: {
                prefixes: ["Ail", "Bri", "Ceri", "Dor", "Eil", "Fion", "Gwyn", "Ise", "Mai", "Muir", "Rhos", "Sio"],
                suffixes: ["a", "id", "wen", "ann", "ith", "na", "ell", "ra", "eth", "lin", "an", "ne"],
            },
        },
        epithets: ["Mossback", "of the Quiet Wood", "Rootwalker", "the Gentle", "Fernkeeper", "Bramblebeard"],
        sections: [
            {
                heading: "Firbolg names",
                body: [
                    "Firbolgs are reclusive forest people who prefer to stay hidden and see themselves as guardians of nature. Their names in many settings share the soft, rolling sound of Celtic languages, which fits their druidic culture.",
                    "These names often come with a forest-themed title, since firbolgs rarely care for family names.",
                ],
            },
        ],
        examples: [
            { name: "Tormach Mossback", gender: "Male", fit: "Gentle giant guarding a grove" },
            { name: "Muirlin", gender: "Female", fit: "Druid who speaks to trees" },
            { name: "Ruadhal Rootwalker", gender: "Male", fit: "Ranger who left the forest" },
            { name: "Gwynwen of the Quiet Wood", gender: "Female", fit: "Herbalist and healer" },
        ],
        faqs: [faqDnd("firbolg"), { q: "Are firbolg names Celtic?", a: "Firbolgs take their name from Irish legend, so a Celtic-flavoured style fits them well." }, faqFree()],
    },
    {
        slug: "dnd-kenku-names",
        name: "DnD Kenku",
        category: "dnd",
        title: "DnD Kenku Name Generator",
        metaDescription: "Generate kenku names for DnD 5e: names based on sounds and noises the kenku mimic. Fun and unique, free and unlimited.",
        intro: "Kenku can only mimic sounds they have heard, so their names are noises: a ringing bell, a creaking door, a sword being drawn.",
        names: {
            neutral: {
                prefixes: [
                    "Clanging", "Creaking", "Rattling", "Whistling", "Scraping", "Ringing", "Dripping", "Crackling", "Squeaking",
                    "Thudding", "Rustling", "Snapping",
                ],
                suffixes: [" Chain", " Door", " Kettle", " Bell", " Gate", " Coin", " Floorboard", " Shutter", " Lockpick", " Sword", " Wheel", " Pot"],
            },
        },
        sections: [
            {
                heading: "Why kenku names are sounds",
                body: [
                    "Kenku are cursed bird-folk who cannot create new sounds, only copy ones they have heard. In DnD they often name themselves after a sound, and say their name by imitating it.",
                    "This generator describes that sound in words. Players often enjoy performing the sound itself at the table.",
                ],
            },
        ],
        examples: [
            { name: "Creaking Floorboard", gender: "Any", fit: "Rogue who gets caught every time" },
            { name: "Ringing Bell", gender: "Any", fit: "Cleric of a temple" },
            { name: "Rattling Chain", gender: "Any", fit: "Escaped prisoner" },
            { name: "Whistling Kettle", gender: "Any", fit: "Cheerful cook" },
        ],
        faqs: [faqDnd("kenku"), { q: "How do I say my kenku's name?", a: "Imitate the sound! 'Creaking Floorboard' is introduced with a creak." }, faqFree()],
    },
    {
        slug: "dnd-orc-names",
        name: "DnD Orc",
        category: "dnd",
        title: "DnD Orc Name Generator",
        metaDescription: "Generate orc names for DnD 5e: short, brutal orcish names with battle titles for barbarians and warlords. Free and unlimited.",
        intro: "Short, brutal names for orcs, from war-chiefs and shamans to grim survivors of the tribe.",
        names: {
            male: {
                prefixes: ["Bar", "Dur", "Grak", "Gor", "Kru", "Mok", "Nar", "Rag", "Shag", "Thar", "Ug", "Zug"],
                suffixes: ["ag", "ok", "nash", "gul", "uk", "th", "z", "ush", "ar", "g", "bash", "rog"],
            },
            female: {
                prefixes: ["Bag", "Emb", "Grun", "Kan", "Mog", "Nee", "Ova", "Sha", "Sut", "Ura", "Vol", "Yev"],
                suffixes: ["a", "i", "ga", "sha", "ra", "k", "tha", "ul", "ka", "na", "gi", "e"],
            },
        },
        epithets: ["Bonebreaker", "the Red Tusk", "Skullcleaver", "One-Ear", "Blackblade", "the Howler", "Ironhide", "of the Broken Spear"],
        sections: [
            {
                heading: "Orc names",
                body: [
                    "Orcs in many DnD settings live in tribes where strength and survival come first. Their names are short and guttural, easy to shout across a battlefield, and many orcs earn titles that boast of their deeds.",
                    "In newer DnD books orcs are full people with their own cultures, not just villains, so these names suit player characters as well as raiders.",
                ],
            },
        ],
        examples: [
            { name: "Grakush Bonebreaker", gender: "Male", fit: "War-chief of a mountain tribe" },
            { name: "Shasha the Howler", gender: "Female", fit: "Shaman who speaks to storms" },
            { name: "Dur", gender: "Male", fit: "Quiet bodyguard" },
            { name: "Uraga One-Ear", gender: "Female", fit: "Mercenary captain" },
        ],
        faqs: [faqDnd("orc"), { q: "Can orcs be good characters?", a: "Yes. Modern DnD books treat orcs as a playable people with their own cultures." }, faqFree()],
    },
    {
        slug: "dnd-eladrin-names",
        name: "DnD Eladrin",
        category: "dnd",
        title: "DnD Eladrin Name Generator",
        metaDescription: "Generate eladrin names for DnD 5e: seasonal, fey-touched elven names for spring, summer, autumn and winter eladrin.",
        intro: "Fey-touched elven names for eladrin, whose moods shift with the seasons of the Feywild.",
        names: {
            male: {
                prefixes: ["Aer", "Cyr", "Fae", "Ivy", "Lir", "Nae", "Rhy", "Sel", "Syl", "Tae", "Vael", "Yll"],
                suffixes: ["andil", "ion", "eth", "ric", "orin", "anis", "ael", "ar", "ion", "is", "athar", "on"],
            },
            female: {
                prefixes: ["Aely", "Bri", "Cael", "Elo", "Fae", "Iri", "Lyr", "Mel", "Nym", "Sae", "Thi", "Yse"],
                suffixes: ["anna", "ith", "wen", "ra", "lia", "elle", "isse", "ara", "aine", "ys", "a", "ira"],
            },
        },
        epithets: ["of the Spring Court", "of the Summer Court", "of the Autumn Court", "of the Winter Court", "Frostbloom", "Leaffall", "Dawnblossom", "Sunrevel"],
        sections: [
            {
                heading: "Names that change with the seasons",
                body: [
                    "Eladrin are elves of the Feywild, magically linked to the seasons. Their personalities, and sometimes their appearance, shift between the joy of spring, the boldness of summer, the calm of autumn and the sorrow of winter.",
                    "This generator creates graceful fey names and often adds a seasonal title, which makes a great hook for roleplay.",
                ],
            },
        ],
        examples: [
            { name: "Vaelathar of the Winter Court", gender: "Male", fit: "Melancholy blade-dancer" },
            { name: "Lyrwen Dawnblossom", gender: "Female", fit: "Spring eladrin full of mischief" },
            { name: "Rhyion Leaffall", gender: "Male", fit: "Autumn eladrin sage" },
            { name: "Iriaine", gender: "Female", fit: "Summer eladrin warrior" },
        ],
        faqs: [faqDnd("eladrin"), { q: "What are eladrin seasons?", a: "Eladrin are tied to spring, summer, autumn or winter, which affects their mood and powers." }, faqFree()],
    },
    {
        slug: "dnd-fairy-names",
        name: "DnD Fairy",
        category: "dnd",
        title: "DnD Fairy Name Generator",
        metaDescription: "Generate fairy names for DnD 5e: whimsical fey names for tiny winged heroes from the Feywild. Free and unlimited.",
        intro: "Whimsical names for DnD fairies, the tiny winged folk of the Feywild who see the world as one big game.",
        names: {
            neutral: {
                prefixes: ["Bell", "Bram", "Clover", "Dew", "Fig", "Glim", "Honey", "Moth", "Nettle", "Pip", "Thistle", "Twig", "Wisp", "Puck"],
                suffixes: ["", "ble", "drop", "kin", "let", "mer", "s", "sy", "wick", "wing", "y", "flit"],
            },
        },
        epithets: ["Moonpetal", "of the Toadstool Ring", "Dandelion-Rider", "the Giggling", "Nightblossom", "Sugarsnap", "of the Thousand Riddles"],
        sections: [
            {
                heading: "Fairy names",
                body: [
                    "DnD fairies are small fey creatures with magic in their blood. In the Feywild, names are playful and often borrowed from flowers, insects and small, sparkling things.",
                    "This generator mixes those tiny, nature-themed words into names, sometimes with a whimsical title.",
                ],
            },
        ],
        examples: [
            { name: "Thistlewick Moonpetal", gender: "Any", fit: "Druid who rides a moth" },
            { name: "Pipkin", gender: "Any", fit: "Prankster bard" },
            { name: "Dewdrop the Giggling", gender: "Any", fit: "Sorcerer with wild magic" },
            { name: "Nettlelet", gender: "Any", fit: "Fierce little fighter" },
        ],
        faqs: [faqDnd("fairy"), { q: "How is this different from the general fairy generator?", a: "This one is tuned for DnD's playable fairy. Our Fairy generator in Fantasy Races suits fairy-tale and folklore fairies." }, faqFree()],
    },
    {
        slug: "dnd-warforged-names",
        name: "DnD Warforged",
        category: "dnd",
        title: "DnD Warforged Name Generator",
        metaDescription: "Generate warforged names for DnD 5e: designations, nicknames and chosen names for living constructs. Free and unlimited.",
        intro: "Names for warforged, living constructs built for war who must decide who they are once the war is over.",
        names: {
            neutral: {
                prefixes: [
                    "Anchor", "Bastion", "Cart", "Church", "Crunch", "Echo", "Glaive", "Hammer", "Lantern", "Pierce", "Rune",
                    "Sentinel", "Steady", "Vault", "Warden", "Iron",
                ],
                suffixes: [""],
            },
        },
        epithets: ["Unit 7", "Mark IX", "Model 43", "Unit 112", "Mark II", "Unit 19"],
        sections: [
            {
                heading: "From number to name",
                body: [
                    "Warforged were made as soldiers and often began life with a serial designation. Many were given nicknames by their squads, usually a single word describing their job or personality, and some later choose a name for themselves.",
                    "This generator gives that kind of descriptive name and sometimes a leftover designation, a nice detail for a character's backstory.",
                ],
            },
        ],
        examples: [
            { name: "Lantern", gender: "Any", fit: "Scout who lights the way" },
            { name: "Bastion Unit 7", gender: "Any", fit: "Former fortress guard" },
            { name: "Echo", gender: "Any", fit: "Warforged who copies other people's habits" },
            { name: "Steady Mark IX", gender: "Any", fit: "Calm, dependable fighter" },
        ],
        faqs: [faqDnd("warforged"), { q: "Do warforged have genders?", a: "Warforged are usually considered genderless, though some choose an identity. These names are neutral." }, faqFree()],
    },
    {
        slug: "dnd-minotaur-names",
        name: "DnD Minotaur",
        category: "dnd",
        title: "DnD Minotaur Name Generator",
        metaDescription: "Generate minotaur names for DnD 5e: proud, horned warrior names with titles. Free and unlimited.",
        intro: "Proud, booming names for minotaurs, horned warriors who face every problem head first.",
        names: {
            male: {
                prefixes: ["Ast", "Bor", "Dak", "Gor", "Hast", "Kar", "Mak", "Tor", "Tauk", "Vor", "Zar", "Bul"],
                suffixes: ["erion", "ok", "ath", "nos", "orr", "ax", "os", "ag", "ius", "un", "us", "ron"],
            },
            female: {
                prefixes: ["Ast", "Bel", "Dar", "Hel", "Kas", "Mer", "Ria", "Sor", "Tal", "Teth", "Vor", "Zes"],
                suffixes: ["ia", "a", "ra", "ena", "ithe", "osa", "ara", "is", "ea", "ana", "oth", "ia"],
            },
        },
        epithets: ["Hornbreaker", "the Labyrinth-Born", "Bronzehoof", "the Charging", "of the Red Maze", "Ironhorn"],
        sections: [
            {
                heading: "Minotaur names",
                body: [
                    "Minotaurs come from Greek myth, where the first minotaur was kept in the Labyrinth of Crete. In fantasy games they are powerful warriors, sailors and gladiators, and their names often borrow that ancient Mediterranean sound.",
                    "This generator mixes Greek-flavoured names with heavy, booming syllables and adds titles that praise strength and horns.",
                ],
            },
        ],
        examples: [
            { name: "Asterion Hornbreaker", gender: "Male", fit: "Gladiator champion" },
            { name: "Kasosa", gender: "Female", fit: "Ship captain and navigator" },
            { name: "Torok the Charging", gender: "Male", fit: "Barbarian with a short temper" },
            { name: "Tethara Bronzehoof", gender: "Female", fit: "Temple guardian" },
        ],
        faqs: [faqDnd("minotaur"), { q: "Where do minotaurs come from?", a: "The original minotaur comes from Greek myth. In DnD they are a playable people in several settings." }, faqFree()],
    },
];
