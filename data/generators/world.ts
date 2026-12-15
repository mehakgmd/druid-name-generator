import type { Generator } from "../types";
import { faqFree, faqRealNames, list } from "./helpers";

export const world: Generator[] = [
    {
        slug: "korean-names",
        name: "Korean",
        category: "world",
        title: "Korean Name Generator",
        metaDescription: "Generate Korean names with family names first, for male and female characters in stories, games and K-drama inspired fiction.",
        intro: "Modern Korean names written the Korean way: family name first, then a two-syllable given name.",
        names: {
            male: {
                prefixes: ["Kim ", "Lee ", "Park ", "Choi ", "Jung ", "Kang ", "Cho ", "Yoon ", "Jang ", "Lim ", "Han ", "Shin ", "Seo ", "Kwon "],
                suffixes: ["Minjun", "Seojun", "Dohyun", "Jiho", "Hyunwoo", "Junseo", "Taeyang", "Sungmin", "Jaehyun", "Donghyun", "Youngho", "Jihoon"],
            },
            female: {
                prefixes: ["Kim ", "Lee ", "Park ", "Choi ", "Jung ", "Kang ", "Cho ", "Yoon ", "Jang ", "Lim ", "Han ", "Shin ", "Seo ", "Kwon "],
                suffixes: ["Seoyeon", "Jiwoo", "Haeun", "Minseo", "Jiyoon", "Soyeon", "Yuna", "Eunji", "Hyejin", "Subin", "Dahye", "Yerin"],
            },
        },
        sections: [
            {
                heading: "How Korean names work",
                body: [
                    "A Korean name usually has a one-syllable family name followed by a two-syllable given name, as in Kim Minjun. A handful of family names, led by Kim, Lee and Park, are shared by a large share of the population.",
                    "Each syllable of a given name is traditionally linked to a Chinese character (hanja) that gives it meaning, so two people with the same name may write it differently.",
                ],
            },
        ],
        examples: [
            { name: "Park Jiho", gender: "Male", fit: "University student in a slice-of-life story" },
            { name: "Kim Seoyeon", gender: "Female", fit: "Ambitious young lawyer" },
            { name: "Kang Taeyang", gender: "Male", fit: "Idol trainee" },
            { name: "Yoon Haeun", gender: "Female", fit: "Café owner with a secret" },
        ],
        faqs: [faqRealNames("Korean"), faqFree(), { q: "Why is the family name first?", a: "That is the normal order in Korean. Many Koreans switch it when living abroad." }],
    },
    {
        slug: "welsh-names",
        name: "Welsh",
        category: "world",
        title: "Welsh Name Generator",
        metaDescription: "Generate Welsh first and last names for male and female characters. Traditional and modern Welsh names, free and unlimited.",
        intro: "Traditional and modern Welsh names, from Dafydd and Rhiannon to the classic Joneses and Evanses.",
        names: {
            male: list(["Rhys", "Dafydd", "Gethin", "Iolo", "Emyr", "Owain", "Huw", "Aled", "Bryn", "Cai", "Dylan", "Gareth", "Ioan", "Llywelyn"]),
            female: list(["Angharad", "Bethan", "Carys", "Eleri", "Ffion", "Gwenllian", "Nia", "Seren", "Rhiannon", "Mared", "Lowri", "Elin", "Catrin", "Megan"]),
        },
        surnames: list(["Jones", "Davies", "Evans", "Thomas", "Roberts", "Hughes", "Lewis", "Morgan", "Griffiths", "Owen", "Price", "Pritchard", "Vaughan", "Rees"]),
        sections: [
            {
                heading: "About Welsh names",
                body: [
                    "Many Welsh first names come from the Welsh language and its legends: Rhiannon is a figure from the medieval Mabinogion, and Seren means 'star'. Letters like 'dd' (said like 'th' in 'this') and 'll' give Welsh names their distinctive look.",
                    "Welsh surnames are often patronymic in origin. 'Jones' comes from John and 'Pritchard' from 'ap Richard', meaning 'son of Richard', which is why so few surnames are shared by so many people in Wales.",
                ],
            },
        ],
        examples: [
            { name: "Dafydd Pritchard", gender: "Male", fit: "Choir singer and rugby fan" },
            { name: "Rhiannon Vaughan", gender: "Female", fit: "Folk musician" },
            { name: "Owain Griffiths", gender: "Male", fit: "Hill farmer" },
            { name: "Seren Morgan", gender: "Female", fit: "Astronomer" },
        ],
        faqs: [faqRealNames("Welsh"), faqFree(), { q: "How do you pronounce 'dd' in Welsh?", a: "Like the 'th' in 'this'. So Dafydd sounds roughly like 'DAV-ith'." }],
    },
    {
        slug: "irish-names",
        name: "Irish",
        category: "world",
        title: "Irish Name Generator",
        metaDescription: "Generate Irish first and last names with authentic Gaelic spellings, for male and female characters. Free and unlimited.",
        intro: "Irish names with their proper Gaelic spellings, from Saoirse and Oisín to the O'Briens and Kavanaghs.",
        names: {
            male: list(["Cian", "Darragh", "Oisín", "Ruairí", "Tadhg", "Conor", "Seán", "Pádraig", "Eoin", "Fionn", "Cathal", "Diarmuid", "Ciarán", "Colm"]),
            female: list(["Aoife", "Saoirse", "Niamh", "Siobhán", "Róisín", "Caoimhe", "Clodagh", "Gráinne", "Orla", "Aisling", "Méabh", "Sinéad", "Áine", "Ciara"]),
        },
        surnames: list(["Murphy", "Kelly", "O'Sullivan", "Walsh", "O'Brien", "Byrne", "Ryan", "O'Connor", "O'Neill", "Doyle", "McCarthy", "Gallagher", "Quinn", "Kavanagh"]),
        sections: [
            {
                heading: "About Irish names",
                body: [
                    "Irish first names come from the Irish language and its myths. Spellings can look surprising to English speakers: Niamh is said 'Neev', Saoirse 'SEER-sha' and Tadhg 'Tige'.",
                    "Many Irish surnames begin with O' (descendant of) or Mac/Mc (son of), followed by the name of an ancestor.",
                ],
            },
        ],
        examples: [
            { name: "Oisín Gallagher", gender: "Male", fit: "Fiddle player in a Dublin pub" },
            { name: "Saoirse Kavanagh", gender: "Female", fit: "Journalist chasing a story" },
            { name: "Tadhg O'Sullivan", gender: "Male", fit: "Fisherman on the west coast" },
            { name: "Caoimhe Byrne", gender: "Female", fit: "Medical student" },
        ],
        faqs: [faqRealNames("Irish"), faqFree(), { q: "How do you say Caoimhe?", a: "Usually 'KEE-va' or 'KWEE-va', depending on the region." }],
    },
    {
        slug: "british-names",
        name: "British",
        category: "world",
        title: "British Name Generator",
        metaDescription: "Generate British first and last names, classic and modern, for characters in stories and games. Free and unlimited.",
        intro: "Classic British names, from Arthur and Florence to the Smiths, Taylors and Clarkes.",
        names: {
            male: list(["Oliver", "Harry", "George", "Arthur", "Thomas", "Edward", "William", "James", "Alfie", "Henry", "Charlie", "Freddie", "Oscar", "Archie"]),
            female: list(["Olivia", "Amelia", "Isla", "Ava", "Lily", "Florence", "Emily", "Grace", "Poppy", "Charlotte", "Evie", "Matilda", "Rosie", "Imogen"]),
        },
        surnames: list(["Smith", "Taylor", "Brown", "Wilson", "Johnson", "Walker", "Wright", "Robinson", "Thompson", "Hall", "Green", "Wood", "Clarke", "Cooper", "Harris", "Ashworth"]),
        sections: [
            {
                heading: "About British names",
                body: [
                    "Many of the most common British surnames come from medieval jobs (Smith, Taylor, Cooper, Wright), places (Wood, Hall, Green) or fathers' names (Johnson, Robinson). Popular first names move in cycles, and Victorian classics like Arthur, Florence and Matilda have become popular again.",
                ],
            },
        ],
        examples: [
            { name: "Arthur Ashworth", gender: "Male", fit: "Detective inspector" },
            { name: "Florence Cooper", gender: "Female", fit: "Village shop owner" },
            { name: "Freddie Clarke", gender: "Male", fit: "Schoolboy hero" },
            { name: "Imogen Walker", gender: "Female", fit: "Barrister" },
        ],
        faqs: [faqRealNames("British"), faqFree(), { q: "Where does the surname Smith come from?", a: "From the medieval word for a metalworker, such as a blacksmith." }],
    },
    {
        slug: "french-names",
        name: "French",
        category: "world",
        title: "French Name Generator",
        metaDescription: "Generate French first and last names with accents, for male and female characters. Free and unlimited.",
        intro: "Elegant French names with their accents intact, from Amélie and Étienne to the Duboises and Fontaines.",
        names: {
            male: list(["Louis", "Gabriel", "Hugo", "Lucas", "Antoine", "Julien", "Mathieu", "Théo", "Pierre", "Étienne", "Raphaël", "Baptiste", "Rémi", "Olivier"]),
            female: list(["Camille", "Chloé", "Léa", "Manon", "Juliette", "Amélie", "Inès", "Margaux", "Élise", "Clémence", "Céline", "Sophie", "Aurélie", "Noémie"]),
        },
        surnames: list(["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Fontaine", "Rousseau", "Mercier"]),
        sections: [
            {
                heading: "About French names",
                body: [
                    "French first names often keep their accents (é, è, ë), which change how they sound: Raphaël has three syllables, 'ra-fa-EL'. Compound names like Jean-Pierre or Marie-Claire are also traditional.",
                    "Common French surnames come from first names (Martin, Simon), nicknames (Petit, 'small'; Leroy, 'the king') and places (Dubois, 'of the wood').",
                ],
            },
        ],
        examples: [
            { name: "Étienne Fontaine", gender: "Male", fit: "Pastry chef in Lyon" },
            { name: "Amélie Rousseau", gender: "Female", fit: "Painter in Montmartre" },
            { name: "Julien Moreau", gender: "Male", fit: "Resistance fighter" },
            { name: "Clémence Dubois", gender: "Female", fit: "Perfume maker" },
        ],
        faqs: [faqRealNames("French"), faqFree(), { q: "What does Dubois mean?", a: "'Of the wood', a surname for someone who lived near a forest." }],
    },
    {
        slug: "german-names",
        name: "German",
        category: "world",
        title: "German Name Generator",
        metaDescription: "Generate German first and last names for male and female characters, classic and modern. Free and unlimited.",
        intro: "German names, from Friedrich and Greta to the Müllers, Schmidts and Zimmermanns.",
        names: {
            male: list(["Lukas", "Maximilian", "Felix", "Jonas", "Leon", "Paul", "Matthias", "Stefan", "Tobias", "Florian", "Johannes", "Friedrich", "Moritz", "Karl"]),
            female: list(["Anna", "Lena", "Hannah", "Sophie", "Lea", "Marie", "Katharina", "Johanna", "Greta", "Clara", "Mia", "Charlotte", "Frieda", "Ingrid"]),
        },
        surnames: list(["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann", "Koch", "Richter", "Wolf", "Klein", "Neumann", "Zimmermann"]),
        sections: [
            {
                heading: "About German names",
                body: [
                    "Most common German surnames come from trades: Müller (miller), Schmidt (smith), Schneider (tailor), Fischer (fisher), Weber (weaver) and Zimmermann (carpenter).",
                    "German first names mix old Germanic names like Friedrich and Frieda with names shared across Europe, like Lukas, Anna and Sophie.",
                ],
            },
        ],
        examples: [
            { name: "Friedrich Zimmermann", gender: "Male", fit: "Master clockmaker" },
            { name: "Greta Hoffmann", gender: "Female", fit: "Engineer" },
            { name: "Moritz Becker", gender: "Male", fit: "Baker's apprentice" },
            { name: "Johanna Richter", gender: "Female", fit: "Judge" },
        ],
        faqs: [faqRealNames("German"), faqFree(), { q: "What does Müller mean?", a: "Miller. It is the most common surname in Germany." }],
    },
    {
        slug: "italian-names",
        name: "Italian",
        category: "world",
        title: "Italian Name Generator",
        metaDescription: "Generate Italian first and last names for male and female characters. Free and unlimited.",
        intro: "Warm, musical Italian names, from Lorenzo and Giulia to the Rossis, Ricci and Morettis.",
        names: {
            male: list(["Alessandro", "Lorenzo", "Matteo", "Giovanni", "Marco", "Luca", "Francesco", "Giuseppe", "Antonio", "Stefano", "Davide", "Riccardo", "Tommaso", "Enzo"]),
            female: list(["Giulia", "Francesca", "Chiara", "Sofia", "Alessia", "Martina", "Elena", "Valentina", "Beatrice", "Lucia", "Giorgia", "Bianca", "Serena", "Ginevra"]),
        },
        surnames: list(["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo", "Conti", "De Luca", "Costa", "Moretti"]),
        sections: [
            {
                heading: "About Italian names",
                body: [
                    "Italian names almost always end in a vowel, which gives them their musical rhythm. Many surnames come from nicknames: Rossi from 'rosso' (red, for red hair), Bianchi from 'bianco' (white) and Ferrari from 'ferro' (iron), for a blacksmith.",
                ],
            },
        ],
        examples: [
            { name: "Lorenzo Moretti", gender: "Male", fit: "Vineyard heir" },
            { name: "Ginevra Colombo", gender: "Female", fit: "Opera singer" },
            { name: "Enzo Gallo", gender: "Male", fit: "Race-car mechanic" },
            { name: "Chiara Esposito", gender: "Female", fit: "Neapolitan pizzeria owner" },
        ],
        faqs: [faqRealNames("Italian"), faqFree(), { q: "Why do Italian names end in vowels?", a: "Italian words generally end in vowels, and names follow the same pattern." }],
    },
    {
        slug: "spanish-names",
        name: "Spanish",
        category: "world",
        title: "Spanish Name Generator",
        metaDescription: "Generate Spanish names with two surnames, as used in Spain, for male and female characters. Free and unlimited.",
        intro: "Spanish names with both surnames, the father's and the mother's, as they are used in Spain.",
        names: {
            male: list(["Alejandro", "Daniel", "Pablo", "Javier", "Diego", "Sergio", "Carlos", "Miguel", "Adrián", "Álvaro", "Mateo", "Hugo", "Rafael", "Iker"]),
            female: list(["Lucía", "Sofía", "María", "Paula", "Martina", "Carmen", "Elena", "Valeria", "Alba", "Irene", "Julia", "Daniela", "Inés", "Nerea"]),
        },
        surnames: {
            prefixes: ["García", "Rodríguez", "González", "Fernández", "López", "Martínez", "Sánchez", "Pérez", "Gómez", "Jiménez", "Ruiz", "Hernández"],
            suffixes: [" Díaz", " Moreno", " Romero", " Navarro", " Torres", " Ortega", " Delgado", " Castillo", " Vega", " Molina", " Serrano", " Ramos"],
        },
        sections: [
            {
                heading: "Two surnames",
                body: [
                    "In Spain, people traditionally carry two surnames: the first from their father and the second from their mother, as in Lucía Martínez Romero. Many surnames ending in -ez originally meant 'son of': Rodríguez is 'son of Rodrigo', Fernández 'son of Fernando'.",
                ],
            },
        ],
        examples: [
            { name: "Álvaro Gómez Navarro", gender: "Male", fit: "Flamenco guitarist" },
            { name: "Lucía Martínez Romero", gender: "Female", fit: "Architect in Barcelona" },
            { name: "Iker Ruiz Ortega", gender: "Male", fit: "Basque fisherman" },
            { name: "Nerea Sánchez Vega", gender: "Female", fit: "Footballer" },
        ],
        faqs: [faqRealNames("Spanish"), faqFree(), { q: "Why do Spanish people have two surnames?", a: "Tradition: one comes from the father and one from the mother. Since 2017 parents in Spain can choose the order." }],
    },
    {
        slug: "turkish-names",
        name: "Turkish",
        category: "world",
        title: "Turkish Name Generator",
        metaDescription: "Generate Turkish first and last names with Turkish letters, for male and female characters. Free and unlimited.",
        intro: "Turkish names with their own letters (ş, ğ, ı, ö, ü, ç), from Emre and Zeynep to the Yılmazes and Demirs.",
        names: {
            male: list(["Mehmet", "Mustafa", "Ahmet", "Emre", "Burak", "Can", "Kerem", "Yusuf", "Mert", "Ali", "Hakan", "Oğuz", "Barış", "Serkan"]),
            female: list(["Ayşe", "Fatma", "Zeynep", "Elif", "Merve", "Ece", "Defne", "Selin", "Esra", "Derya", "Aylin", "Nur", "Gül", "Sevgi"]),
        },
        surnames: list(["Yılmaz", "Kaya", "Demir", "Şahin", "Çelik", "Yıldız", "Yıldırım", "Öztürk", "Aydın", "Özdemir", "Arslan", "Doğan", "Kılıç", "Aslan", "Çetin", "Kara"]),
        sections: [
            {
                heading: "About Turkish names",
                body: [
                    "Turkish surnames became law in 1934, when families chose names, many of them meaningful words: Yılmaz means 'undaunted', Demir 'iron', Arslan and Aslan 'lion', and Yıldız 'star'.",
                    "Many first names also carry clear meanings, such as Deniz (sea), Barış (peace) and Gül (rose).",
                ],
            },
        ],
        examples: [
            { name: "Emre Yıldırım", gender: "Male", fit: "Istanbul taxi driver" },
            { name: "Zeynep Arslan", gender: "Female", fit: "Doctor" },
            { name: "Barış Öztürk", gender: "Male", fit: "Musician" },
            { name: "Defne Kaya", gender: "Female", fit: "Archaeologist" },
        ],
        faqs: [faqRealNames("Turkish"), faqFree(), { q: "When did Turkish people get surnames?", a: "The Surname Law of 1934 required every family to choose one." }],
    },
    {
        slug: "arabic-names",
        name: "Arabic",
        category: "world",
        title: "Arabic Name Generator",
        metaDescription: "Generate Arabic first and last names for male and female characters, with meanings. Free and unlimited.",
        intro: "Arabic names used across the Arab world, from Omar and Layla to family names like Haddad and Al-Rashid.",
        names: {
            male: list(["Omar", "Ali", "Hassan", "Khalid", "Yusuf", "Karim", "Tariq", "Samir", "Ibrahim", "Faisal", "Zayd", "Hamza", "Nabil", "Rami"]),
            female: list(["Fatima", "Aisha", "Layla", "Mariam", "Noor", "Yasmin", "Salma", "Huda", "Rania", "Zainab", "Amira", "Lina", "Dalia", "Samira"]),
        },
        surnames: list(["Al-Masri", "Haddad", "Al-Rashid", "Nasser", "Khoury", "Mansour", "Al-Hashimi", "Saleh", "Hamdan", "Aziz", "Al-Amin", "Farouk", "Qasim", "Darwish"]),
        sections: [
            {
                heading: "About Arabic names",
                body: [
                    "Arabic names often carry clear meanings: Karim means 'generous', Noor 'light', Amira 'princess' and Samir 'companion in evening talk'. Family names can come from a trade (Haddad, 'blacksmith'), a place (Al-Masri, 'the Egyptian') or an ancestor.",
                    "Traditional Arabic naming can also include 'ibn' or 'bint' (son or daughter of) and a 'kunya' such as Abu Omar (father of Omar). This generator uses the simple modern first-name-plus-family-name form.",
                ],
            },
        ],
        examples: [
            { name: "Karim Haddad", gender: "Male", fit: "Blacksmith's grandson turned engineer" },
            { name: "Layla Al-Rashid", gender: "Female", fit: "Poet" },
            { name: "Tariq Mansour", gender: "Male", fit: "Merchant in an old souk" },
            { name: "Noor Khoury", gender: "Female", fit: "Journalist" },
        ],
        faqs: [faqRealNames("Arabic"), faqFree(), { q: "What does 'Al-' mean in a surname?", a: "'The'. Al-Masri means 'the Egyptian'." }],
    },
    {
        slug: "african-names",
        name: "African",
        category: "world",
        title: "African Name Generator",
        metaDescription: "Generate African first names from Yoruba, Igbo, Swahili, Zulu, Akan and Amharic traditions, with meanings. Free and unlimited.",
        intro: "First names from across Africa, drawn from Yoruba, Igbo, Swahili, Zulu, Akan and Amharic traditions.",
        names: {
            male: list(["Adebayo", "Chinedu", "Kwame", "Sipho", "Baraka", "Abebe", "Oluwaseun", "Emeka", "Kofi", "Themba", "Jabari", "Tesfaye", "Kayode", "Juma"]),
            female: list(["Folake", "Ngozi", "Ama", "Thandiwe", "Zuri", "Meseret", "Adaeze", "Abena", "Nomvula", "Amani", "Chiamaka", "Makeda", "Yetunde", "Imani"]),
        },
        sections: [
            {
                heading: "Many languages, many traditions",
                body: [
                    "Africa has well over a thousand languages, so there is no single 'African' name style. This generator draws first names from several major traditions: Yoruba and Igbo (Nigeria), Akan (Ghana), Swahili (East Africa), Zulu (South Africa) and Amharic (Ethiopia).",
                    "Names often carry meaning. Akan names like Kwame and Ama mark the day of birth (Saturday), Zuri means 'beautiful' in Swahili, and Thandiwe means 'loved' in Zulu and Xhosa. Pick a family name from the same culture as the first name for a believable character.",
                ],
            },
        ],
        examples: [
            { name: "Chinedu", gender: "Male", fit: "Igbo: 'God leads'" },
            { name: "Thandiwe", gender: "Female", fit: "Zulu/Xhosa: 'loved'" },
            { name: "Kwame", gender: "Male", fit: "Akan: born on a Saturday" },
            { name: "Zuri", gender: "Female", fit: "Swahili: 'beautiful'" },
        ],
        faqs: [
            { q: "Which cultures are these names from?", a: "Yoruba, Igbo, Akan, Swahili, Zulu and Amharic. Check each name's origin and use it with that culture in mind." },
            faqFree(),
            { q: "Why are there no surnames?", a: "Family names vary a lot between cultures. Choose one from the same culture as the first name, so the full name is realistic." },
        ],
    },
    {
        slug: "hawaiian-names",
        name: "Hawaiian",
        category: "world",
        title: "Hawaiian Name Generator",
        metaDescription: "Generate Hawaiian first names with meanings, for male and female characters. Free and unlimited.",
        intro: "Hawaiian names inspired by sea, sky and the islands, from Kai and Kekoa to Leilani and Mahina.",
        names: {
            male: list(["Kai", "Keoni", "Makoa", "Kawika", "Ikaika", "Kekoa", "Nalu", "Koa", "Kaleo", "Mana", "Kainoa", "Pono", "Keanu", "Akoni"]),
            female: list(["Leilani", "Kailani", "Noelani", "Malia", "Kalena", "Nani", "Mahina", "Iolana", "Haunani", "Keala", "Lani", "Pualani", "Moana", "Kaimana"]),
        },
        sections: [
            {
                heading: "About Hawaiian names",
                body: [
                    "The Hawaiian language has only 13 letters, and its names flow with vowels: Kai means 'sea', Koa 'brave' or the koa tree, Lani 'sky' or 'heaven', and Mahina 'moon'.",
                    "Hawaiian names are often given with great care and can carry family meaning, so treat them with respect when using them for characters.",
                ],
            },
        ],
        examples: [
            { name: "Kekoa", gender: "Male", fit: "'The brave one': lifeguard hero" },
            { name: "Mahina", gender: "Female", fit: "'Moon': night-sky navigator" },
            { name: "Nalu", gender: "Male", fit: "'Wave': surfer" },
            { name: "Leilani", gender: "Female", fit: "'Heavenly flower': island musician" },
        ],
        faqs: [
            { q: "Are these real Hawaiian names?", a: "Yes, they are names in use in Hawai'i. Their meanings can depend on context and family, so look deeper before choosing one for something important." },
            faqFree(),
            { q: "How many letters are in the Hawaiian alphabet?", a: "Thirteen: five vowels, seven consonants and the ʻokina (a glottal stop)." },
        ],
    },
    {
        slug: "fantasy-surnames",
        name: "Fantasy Surname",
        category: "world",
        title: "Fantasy Surname Generator",
        metaDescription: "Generate fantasy surnames and family names for any character: heroic, dark, noble or rustic. Free and unlimited.",
        intro: "Family names for any fantasy character, built from the strong, evocative words fantasy writers love.",
        names: {
            neutral: {
                prefixes: ["Ash", "Black", "Bright", "Crow", "Dusk", "Ember", "Frost", "Gold", "Iron", "Moon", "Night", "Oak", "Raven", "Silver", "Storm", "Thorn", "Winter", "Wolf"],
                suffixes: ["bane", "blade", "brook", "crest", "fall", "forge", "hart", "heart", "hollow", "mane", "more", "ridge", "shade", "song", "stone", "vale", "ward", "wood"],
            },
        },
        sections: [
            {
                heading: "Building a fantasy surname",
                body: [
                    "Fantasy surnames are usually compounds: an element, colour, animal or season, plus a landscape word or weapon. 'Ravenshade' suggests a dark family; 'Goldbrook' a wealthy one; 'Ironforge' a family of smiths.",
                    "Pair one of these surnames with a first name from any of our other generators to create a complete character.",
                ],
            },
        ],
        examples: [
            { name: "Ravenshade", gender: "Any", fit: "Old family of spies" },
            { name: "Emberforge", gender: "Any", fit: "Dynasty of master smiths" },
            { name: "Winterhollow", gender: "Any", fit: "Remote northern lords" },
            { name: "Goldbrook", gender: "Any", fit: "Rich merchant house" },
        ],
        faqs: [
            { q: "Can I combine these with other generators?", a: "Yes. Take a first name from any generator and add a surname from this one." },
            faqFree("surnames"),
            { q: "How do I pick a surname that fits my character?", a: "Choose words that match their family history: metals for smiths, animals for hunters, seasons and weather for northern families." },
        ],
    },
];
