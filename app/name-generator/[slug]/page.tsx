import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NameGenerator from "@/components/NameGenerator";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GeneratorCard } from "@/components/GeneratorCard";
import { JsonLd } from "@/components/JsonLd";
import { getCategory } from "@/data/categories";
import { FEATURED_SLUG, generatorPath, generators, getGenerator, relatedTo, shortLabel, toConfig } from "@/data/generators";
import { NAMES_PER_CLICK, siteName } from "@/data/site";
import { hashString } from "@/lib/random";

/**
 * Every part of this page depends on the slug, so there is no slug-free App Shell to share across links.
 * Opt out of instant-navigation validation; the pages are still prerendered by generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
    return generators.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/name-generator/[slug]">): Promise<Metadata> {
    const g = getGenerator((await params).slug);
    if (!g) return {};
    const path = generatorPath(g.slug);
    return {
        // The site is named after the druid generator, so that page skips the "| site name" suffix to avoid repeating it.
        title:
            g.slug === FEATURED_SLUG
                ? { absolute: `${g.title}: Free Druid Names for DnD & Fantasy` }
                : `${g.title}: Free ${shortLabel(g)}`,
        description: g.metaDescription,
        alternates: { canonical: path },
        openGraph: { title: `${g.title} | ${siteName}`, description: g.metaDescription, url: path },
    };
}

export default async function GeneratorPage({ params }: PageProps<"/name-generator/[slug]">) {
    const g = getGenerator((await params).slug);
    if (!g) notFound();

    const category = getCategory(g.category);
    const related = relatedTo(g);
    const accent = { "--accent": category.accent } as React.CSSProperties;

    return (
        <article style={accent}>
            <header className="mx-auto max-w-3xl px-4 pt-10 text-center">
                <div className="flex justify-center">
                    <Breadcrumbs
                        items={[
                            { name: "Home", href: "/" },
                            { name: "Name Generators", href: "/name-generator/" },
                            { name: g.title, href: generatorPath(g.slug) },
                        ]}
                    />
                </div>
                <p className="kicker mt-10">{category.name}</p>
                <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">{g.title}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-xl leading-relaxed text-muted">{g.intro}</p>
            </header>

            <section aria-label={g.title} className="mx-auto mt-10 max-w-6xl px-4">
                <NameGenerator configs={[toConfig(g)]} seed={hashString(g.slug)} count={NAMES_PER_CLICK} />
            </section>

            <div className="mx-auto mt-20 max-w-3xl px-4">
                <div className="divider" aria-hidden>◆</div>

                <div className="prose-grimoire mt-6">
                    {g.sections.map((s) => (
                        <section key={s.heading}>
                            <h2>{s.heading}</h2>
                            {s.body.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </section>
                    ))}
                </div>

                <section className="mt-12">
                    <h2 className="font-display text-2xl text-ink">Example {shortLabel(g)}</h2>
                    <p className="mt-2 text-base text-faint">A few names from this generator, with a character idea for each.</p>
                    <div className="mt-5 overflow-x-auto rounded-sm border border-line">
                        <table className="w-full text-left text-base">
                            <thead className="bg-surface-2 font-display text-xs tracking-[0.15em] uppercase text-brand">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-normal">Name</th>
                                    <th scope="col" className="px-4 py-3 font-normal">{g.exampleColumn ?? "Gender"}</th>
                                    <th scope="col" className="px-4 py-3 font-normal">Character idea</th>
                                </tr>
                            </thead>
                            <tbody>
                                {g.examples.map((e) => (
                                    <tr key={e.name} className="border-t border-line">
                                        <td className="px-4 py-3 text-lg text-ink">{e.name}</td>
                                        <td className="px-4 py-3 text-muted">{e.gender}</td>
                                        <td className="px-4 py-3 text-muted">{e.fit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="mt-14">
                    <h2 className="font-display text-2xl text-ink">Frequently asked questions</h2>
                    <div className="mt-5 divide-y divide-line border-y border-line">
                        {g.faqs.map((f) => (
                            <details key={f.q} className="group py-4">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-ink marker:hidden">
                                    {f.q}
                                    <span aria-hidden className="text-brand transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </div>

            <section className="mx-auto mt-20 max-w-6xl px-4">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="font-display text-2xl text-ink">More name generators</h2>
                    <Link href="/name-generator/" className="shrink-0 font-display text-xs tracking-[0.2em] uppercase text-brand hover:text-brand-strong">
                        View all →
                    </Link>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((r) => (
                        <GeneratorCard key={r.slug} g={r} />
                    ))}
                </div>
            </section>

            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: g.faqs.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                    })),
                }}
            />
        </article>
    );
}
