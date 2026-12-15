import type { Generator } from "../types";
import { faqFree, list } from "./helpers";

export const medieval: Generator[] = [
    {
        slug: "medieval-names",
        name: "Medieval",
        category: "medieval",
        title: "Medieval Name Generator",
        metaDescription: "Generate medieval English names with bynames for peasants, knights, merchants and nobles. Historical-style names, free and unlimited.",
        intro: "Names from the medieval English village and manor, each with the byname neighbours would have used.",
        names: {
            male: list(["Aldous", "Baldwin", "Geoffrey", "Gilbert", "Hugh", "Osric", "Ralph", "Reginald", "Roger", "Walter", "Wymond", "Godfrey", "Ancel", "Thurstan"]),
            female: list(["Agnes", "Alice", "Amice", "Beatrice", "Cecily", "Edith", "Emma", "Isabel", "Joan", "Mabel", "Matilda", "Rohesia", "Petronilla", "Juliana"]),
        },
        surnames: list(["Atwood", "Fletcher", "Mercer", "Fuller", "Mason", "Chandler", "le Brun", "of Lincoln", "of Ashby", "Bowyer", "Thatcher", "Woodward", "Reeve", "atte Well"]),
        sections: [
            {
                heading: "Names in the Middle Ages",
                body: [
                    "In medieval England a small number of first names were extremely popular: in some records, a large share of men were called John, William, Robert, Richard or Hugh. To tell people apart, neighbours added a byname from a trade (Fletcher, an arrow-maker; Chandler, a candle-maker), a place (Atwood, 'at the wood'; of Lincoln) or a feature (le Brun, 'the brown-haired').",
                    "Over time these bynames became fixed family names, which is why so many English surnames are jobs and places.",
                ],
            },
        ],
        examples: [
            { name: "Osric Fletcher", gender: "Male", fit: "Arrow-maker in a castle town" },
            { name: "Cecily atte Well", gender: "Female", fit: "Alewife at the village well" },
            { name: "Godfrey of Lincoln", gender: "Male", fit: "Wool merchant" },
            { name: "Petronilla Mercer", gender: "Female", fit: "Cloth trader's widow running the business" },
        ],
        faqs: [
            { q: "Are these real medieval names?", a: "Yes. They are first names and bynames found in medieval English records, combined at random." },
            faqFree(),
            { q: "What is a byname?", a: "An extra name used to tell people apart, such as a trade or a place. Many later became surnames." },
        ],
    },
    {
        slug: "roman-names",
        name: "Roman",
        category: "medieval",
        title: "Roman Name Generator",
        metaDescription: "Generate ancient Roman names with praenomen, nomen and cognomen for citizens, legionaries and senators. Free and unlimited.",
        intro: "Authentic-style Roman names in three parts, for legionaries, senators, merchants and matrons of the empire.",
        names: {
            male: {
                prefixes: ["Gaius ", "Lucius ", "Marcus ", "Publius ", "Quintus ", "Titus ", "Gnaeus ", "Sextus ", "Aulus ", "Decimus ", "Servius ", "Tiberius "],
                suffixes: ["Aurelius", "Cornelius", "Fabius", "Valerius", "Claudius", "Flavius", "Antonius", "Aemilius", "Cassius", "Junius", "Licinius", "Sempronius"],
            },
            female: list(["Aurelia", "Cornelia", "Fabia", "Valeria", "Claudia", "Flavia", "Antonia", "Aemilia", "Cassia", "Junia", "Licinia", "Sempronia"]),
        },
        surnames: list(["Rufus", "Maximus", "Felix", "Severus", "Celer", "Paullus", "Longinus", "Varro", "Agricola", "Corvus", "Scaurus", "Lepidus", "Gallus", "Nerva"]),
        femaleSurnames: list(["Prima", "Secunda", "Tertia", "Maior", "Minor", "Paulla", "Marcella", "Severa", "Rufina", "Lucilla", "Faustina", "Galla"]),
        sections: [
            {
                heading: "The three names of a Roman citizen",
                body: [
                    "A Roman man usually had three names (tria nomina): a personal name or praenomen (Marcus), a family or clan name, the nomen (Aurelius), and a cognomen (Rufus), often a nickname that became hereditary, such as Rufus ('red-haired') or Agricola ('farmer').",
                    "Roman women were generally known by the feminine form of their family's nomen (Aurelia, Cornelia), sometimes followed by a distinguishing name such as Prima ('first') or Minor ('the younger').",
                ],
            },
        ],
        examples: [
            { name: "Quintus Valerius Corvus", gender: "Male", fit: "Centurion on the northern frontier" },
            { name: "Cornelia Secunda", gender: "Female", fit: "Senator's shrewd daughter" },
            { name: "Aulus Flavius Agricola", gender: "Male", fit: "Veteran turned farmer" },
            { name: "Aemilia Faustina", gender: "Female", fit: "Priestess of Vesta" },
        ],
        faqs: [
            { q: "What are the tria nomina?", a: "The three names of a Roman man: praenomen (personal), nomen (family) and cognomen (branch or nickname)." },
            faqFree(),
            { q: "Why do Roman women have only two names here?", a: "Women usually used the feminine form of the family name plus a distinguishing name, rather than a personal praenomen." },
        ],
    },
    {
        slug: "viking-names",
        name: "Viking",
        category: "medieval",
        title: "Viking Name Generator",
        metaDescription: "Generate Viking names with bold bynames for raiders, shieldmaidens and jarls. Old Norse names, free and unlimited.",
        intro: "Old Norse names for raiders, traders and shieldmaidens, with the bold bynames the sagas love.",
        names: {
            male: list(["Arnbjorn", "Asgeir", "Egil", "Gisli", "Hakon", "Halfdan", "Ketil", "Orm", "Skarde", "Sten", "Toke", "Vagn", "Ulfar", "Grim"]),
            female: list(["Alfhild", "Asa", "Bodil", "Dagny", "Estrid", "Gunnhild", "Gyda", "Ingrid", "Ragnhild", "Signy", "Thora", "Tove", "Saga", "Helga"]),
        },
        epithets: [
            "the Bold", "Ironside", "Flatnose", "the Black", "Snake-Eye", "the Peaceful", "Ship-Breaker", "the Unlucky",
            "Silkbeard", "the Far-Traveller", "Bearskin", "Hard-Ruler", "the Fair", "Spear-Shaker",
        ],
        sections: [
            {
                heading: "Viking names and bynames",
                body: [
                    "Viking-age Scandinavians often had just one given name, frequently built from words for gods, animals and battle: 'Ulf' (wolf), 'Bjorn' (bear), 'Orm' (serpent), 'Gunn' (battle). The sagas are full of bynames that describe a person's looks, temper or deeds, such as 'the Peaceful' or 'Flatnose'.",
                    "Our Norse generator adds 'son of' and 'daughter of' patronymics; this one focuses on the colourful bynames.",
                ],
            },
        ],
        examples: [
            { name: "Halfdan Ship-Breaker", gender: "Male", fit: "Raider who wrecked a royal fleet" },
            { name: "Gunnhild the Fair", gender: "Female", fit: "Jarl's wife and power behind the throne" },
            { name: "Orm Snake-Eye", gender: "Male", fit: "Cunning trader" },
            { name: "Estrid the Far-Traveller", gender: "Female", fit: "Explorer who sailed west" },
        ],
        faqs: [
            { q: "Are these real Viking names?", a: "The given names are genuine Old Norse names. The bynames are in the style of the sagas." },
            faqFree(),
            { q: "What's the difference between Viking and Norse names here?", a: "This generator adds saga-style bynames; the Norse generator builds names with patronymics like -sson and -sdottir." },
        ],
    },
];
