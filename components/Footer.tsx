import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteName } from "@/data/site";
import { categoriesWithGenerators, generatorPath, getGenerator, shortLabel } from "@/data/generators";
import { Sigil } from "./Sigil";

const POPULAR = [
    "druid-names", "dnd-elf-names", "dnd-tiefling-names", "dragon-names", "dwarf-names",
    "wizard-names", "viking-names", "fantasy-surnames", "country-names",
];

/** Cached so the footer can be prerendered; refreshed daily, so the year rolls over on its own. */
async function CurrentYear() {
    "use cache";
    cacheLife("days");
    return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
    const cats = categoriesWithGenerators();
    const popular = POPULAR.map(getGenerator).filter((g) => g !== undefined);
    // Headings are larger than the links under them, with a short gradient bar as an accent.
    const heading =
        "mb-5 font-display text-lg font-semibold text-ink after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-gradient-to-r after:from-brand after:to-pink";
    const link = "text-[0.95rem] text-muted transition-colors hover:text-brand-strong";

    return (
        <footer className="mt-24 border-t border-line bg-white/60 backdrop-blur-md">
            <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-x-16 gap-y-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.6fr_1fr_1.5fr_1fr] lg:px-10 lg:py-20 xl:gap-x-24">
                <div>
                    <Link href="/" className="flex items-center gap-2.5">
                        <Sigil className="h-9 w-9 text-brand" />
                        <span className="font-display text-xl font-semibold text-ink">{siteName}</span>
                    </Link>
                    <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted">
                        Free fantasy name generators for DnD races, classes, creatures, gods, real-world cultures and places.
                        Every name is generated fresh, for your games, stories and characters.
                    </p>
                </div>
                <nav aria-labelledby="f-popular">
                    <h2 id="f-popular" className={heading}>Popular</h2>
                    <ul className="space-y-2.5">
                        {popular.map((g) => (
                            <li key={g.slug}>
                                <Link href={generatorPath(g.slug)} className={link}>{shortLabel(g)}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-labelledby="f-cats">
                    <h2 id="f-cats" className={heading}>Categories</h2>
                    <ul className="grid grid-cols-[auto_auto] justify-start gap-x-12 gap-y-2.5">
                        {cats.map((c) => (
                            <li key={c.key}>
                                <Link href={`/name-generator/#${c.key}`} className={`${link} whitespace-nowrap`}>{c.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-labelledby="f-site">
                    <h2 id="f-site" className={heading}>Site</h2>
                    <ul className="space-y-2.5">
                        <li><Link href="/name-generator/" className={link}>All generators</Link></li>
                        <li><Link href="/about/" className={link}>About</Link></li>
                        <li><Link href="/contact/" className={link}>Contact Us</Link></li>
                        <li><Link href="/privacy-policy/" className={link}>Privacy Policy</Link></li>
                        <li><Link href="/terms-and-conditions/" className={link}>Terms &amp; Conditions</Link></li>
                    </ul>
                </nav>
            </div>
            <div className="border-t border-line">
                <p className="mx-auto max-w-[90rem] px-4 py-6 text-center text-sm text-faint sm:px-6 lg:px-10">
                    © <CurrentYear /> {siteName}. Names are generated for inspiration, not as historical records.
                </p>
            </div>
        </footer>
    );
}
