import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { generators } from "@/data/generators";
import { siteName } from "@/data/site";

export const metadata: Metadata = {
    title: "About",
    description: `What ${siteName} is, how the names are made, and how to use them.`,
    alternates: { canonical: "/about/" },
};

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-3xl px-4 pt-10">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about/" }]} />
            <h1 className="mt-10 font-display text-4xl font-semibold">About {siteName}</h1>
            <div className="prose-grimoire mt-6">
                <p>
                    {siteName} is a collection of {generators.length} free fantasy name generators for game masters, players,
                    writers and anyone who needs a name that sounds like it came from another world.
                </p>
                <h2>How the names are made</h2>
                <p>
                    Each generator has its own hand-picked set of name parts, chosen to match the sound of a culture, a
                    people or a kind of character. When you press Generate, the parts are combined at random in your browser,
                    so you get new names every time, and nothing you generate is sent anywhere.
                </p>
                <p>
                    Some generators add family names or titles. The god generators skip the names of well-known real
                    deities, so the gods you create are your own.
                </p>
                <h2>Using the names</h2>
                <p>
                    The names are free to use in campaigns, novels, games, streams and anything else, with no credit
                    required. They are made for inspiration and are not historical records, so check a reliable source if you
                    need a name with a specific real-world meaning.
                </p>
                <p>
                    <Link href="/name-generator/" className="text-brand underline-offset-4 hover:underline">
                        Browse all generators →
                    </Link>
                </p>
            </div>
        </div>
    );
}
