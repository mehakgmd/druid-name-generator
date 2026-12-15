import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GeneratorCard } from "@/components/GeneratorCard";
import { categoriesWithGenerators, generators } from "@/data/generators";

export const metadata: Metadata = {
    title: "All Fantasy Name Generators",
    description: `Browse ${generators.length} free fantasy name generators: character classes, elves, creatures, gods and mythic cultures.`,
    alternates: { canonical: "/name-generator/" },
};

export default function AllGeneratorsPage() {
    const cats = categoriesWithGenerators();
    return (
        <div className="mx-auto max-w-6xl px-4 pt-10">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Name Generators", href: "/name-generator/" }]} />
            <header className="mt-10 max-w-2xl">
                <p className="kicker">The Grimoire</p>
                <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">All Name Generators</h1>
                <p className="mt-5 text-xl text-muted">
                    {generators.length} generators for heroes, monsters, gods and the peoples of legend. Pick one and press
                    Generate.
                </p>
            </header>

            <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
                {cats.map((c) => (
                    <a
                        key={c.key}
                        href={`#${c.key}`}
                        style={{ "--accent": c.accent } as React.CSSProperties}
                        className="rounded-sm border border-line px-3 py-1.5 font-display text-xs tracking-[0.15em] uppercase text-[var(--accent)] hover:border-[color:var(--accent)]"
                    >
                        {c.name} ({c.generators.length})
                    </a>
                ))}
            </nav>

            {cats.map((c) => (
                <section key={c.key} id={c.key} aria-labelledby={`${c.key}-h`} className="mt-16 scroll-mt-24" style={{ "--accent": c.accent } as React.CSSProperties}>
                    <h2 id={`${c.key}-h`} className="font-display text-2xl text-ink">
                        <span className="text-[var(--accent)]">◆</span> {c.name}
                    </h2>
                    <p className="mt-2 max-w-2xl text-muted">{c.blurb}</p>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {c.generators.map((g) => (
                            <GeneratorCard key={g.slug} g={g} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
