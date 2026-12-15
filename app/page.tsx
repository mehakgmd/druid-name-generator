import type { Metadata } from "next";
import Link from "next/link";
import NameGenerator from "@/components/NameGenerator";
import { GeneratorCard } from "@/components/GeneratorCard";
import { JsonLd } from "@/components/JsonLd";
import { FEATURED_SLUG, categoriesWithGenerators, generators, getGenerator, toConfig } from "@/data/generators";
import { NAMES_PER_CLICK, siteDescription, siteName, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${siteName}: Free Fantasy Name Generators for DnD & Stories` },
  description: siteDescription,
  alternates: { canonical: "/" },
};

/** Cards per category on the home page; the full lists live on /name-generator/. */
const HOME_CARDS = 8;

const steps = [
  { title: "Choose a generator", text: "Pick a class, creature, god or culture, or use the mixed generator on this page." },
  { title: "Generate", text: `Every click summons ${NAMES_PER_CLICK} fresh names. Switch between Random, Male and Female at any time.` },
  { title: "Save & copy", text: "Star the names you like to keep them, then copy one or all of them for your game or story." },
];

export default function Home() {
  const featured = getGenerator(FEATURED_SLUG)!;
  const cats = categoriesWithGenerators();

  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pt-16 text-center sm:pt-20 lg:max-w-5xl">
        {/* Two lines on phones and tablets, one line from lg up. */}
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-6xl lg:text-7xl lg:whitespace-nowrap">
          Fantasy Name{" "}
          <br className="lg:hidden" />
          <span className="bg-gradient-to-r from-brand via-[#c0357a] to-coral bg-clip-text text-transparent">Generators</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed sm:text-xl text-muted">
          Names for druids and dragons, elves and old gods. This generator draws from all {generators.length} of our
          generators at once. Follow a name to find more like it.
        </p>
      </section>

      <section aria-label="Mixed fantasy name generator" className="mx-auto mt-10 max-w-6xl px-4">
        <NameGenerator configs={generators.map(toConfig)} seed={7} count={NAMES_PER_CLICK} showSource />
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <div className="frame grid grid-cols-1 items-center gap-6 rounded-sm p-6 sm:p-8 md:grid-cols-[1fr_auto] md:gap-8 md:p-10">
          <div>
            <p className="kicker">Featured generator</p>
            <h2 className="mt-3 font-display text-3xl text-ink">{featured.title}</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">{featured.intro}</p>
          </div>
          <Link
            href={`/name-generator/${featured.slug}/`}
            className="w-full rounded-sm border border-brand px-6 py-3 text-center sm:w-auto sm:justify-self-start font-display text-sm tracking-[0.12em] uppercase text-brand-strong transition-colors hover:border-ink sm:tracking-[0.2em] hover:bg-ink hover:text-canvas md:justify-self-end"
          >
            Generate druid names
          </Link>
        </div>
      </section>

      {cats.map((c) => (
        <section key={c.key} className="mx-auto mt-20 max-w-6xl px-4" style={{ "--accent": c.accent } as React.CSSProperties}>
          <div className="divider mb-8 font-display text-xs tracking-[0.3em] uppercase">
            <span className="text-[var(--accent)]">{c.name}</span>
          </div>
          <p className="mx-auto max-w-2xl text-center text-muted">{c.blurb}</p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.generators.slice(0, HOME_CARDS).map((g) => (
              <GeneratorCard key={g.slug} g={g} />
            ))}
          </div>
          {c.generators.length > HOME_CARDS && (
            <p className="mt-5 text-center">
              <Link href={`/name-generator/#${c.key}`} className="font-display text-xs tracking-[0.2em] uppercase text-[var(--accent)] hover:underline underline-offset-4">
                See all {c.generators.length} {c.name} generators →
              </Link>
            </p>
          )}
        </section>
      ))}

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <h2 className="text-center font-display text-3xl">How it works</h2>
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="frame rounded-sm p-6">
              <span className="font-display text-4xl text-brand-soft">{["I", "II", "III"][i]}</span>
              <h3 className="mt-3 font-display text-lg text-ink">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteName,
          url: siteUrl,
          description: siteDescription,
        }}
      />
    </>
  );
}
