import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { contactEmail, legalUpdated, siteName } from "@/data/site";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: `The terms for using ${siteName} and the names it generates.`,
    alternates: { canonical: "/terms-and-conditions/" },
};

export default function TermsPage() {
    return (
        <div className="mx-auto max-w-3xl px-4 pt-10">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms & Conditions", href: "/terms-and-conditions/" }]} />
            <h1 className="mt-10 font-display text-4xl font-semibold">Terms &amp; Conditions</h1>
            <p className="mt-3 text-sm text-faint">Last updated: {legalUpdated}</p>
            <div className="prose-grimoire mt-6">
                <p>
                    By using {siteName} (&ldquo;the site&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), you agree to these terms.
                    If you do not agree, please do not use the site.
                </p>

                <h2>Using the generators</h2>
                <p>
                    The name generators are free to use, with no account needed. Please do not try to disrupt the site, for
                    example by overloading it with automated requests, or copy its pages, text or name lists in bulk to
                    publish elsewhere.
                </p>

                <h2>Names you generate</h2>
                <p>
                    You may use the names you generate for any purpose, including commercial work such as published novels,
                    games and streams. No credit is required, although a link back is always appreciated.
                </p>
                <p>
                    Names are put together at random. We do not check whether a generated name is already used by someone
                    else, is a registered trademark, or carries an unwanted meaning in another language. If a name matters
                    to you, for example for a product, a business or a published character, it is your responsibility to
                    check it first.
                </p>

                <h2>Our content</h2>
                <p>
                    The site&apos;s text, design, logo and name-part lists belong to {siteName}. The generated names are
                    yours to use as described above, but the rest of the site may not be republished without permission.
                </p>

                <h2>Trademarks</h2>
                <p>
                    Dungeons &amp; Dragons, D&amp;D and DnD are trademarks of Wizards of the Coast LLC. Other game names
                    mentioned on the site belong to their owners. {siteName} is an independent fan resource and is not
                    affiliated with, endorsed by or sponsored by any of them.
                </p>

                <h2>Accuracy</h2>
                <p>
                    The names are made for fun and inspiration. They are not historical records, translations or
                    authoritative sources on any real language, culture or religion.
                </p>

                <h2>No warranty</h2>
                <p>
                    The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We do not promise that it
                    will always be online, error-free or suitable for a particular purpose, and we may change or remove any
                    generator at any time.
                </p>

                <h2>Limitation of liability</h2>
                <p>
                    To the fullest extent allowed by law, {siteName} is not liable for any loss or damage arising from your
                    use of the site or of any name generated on it.
                </p>

                <h2>Links to other sites</h2>
                <p>
                    If we link to another website, we are not responsible for its content or its privacy practices.
                </p>

                <h2>Privacy</h2>
                <p>
                    How we handle data is explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.
                </p>

                <h2>Changes to these terms</h2>
                <p>
                    We may update these terms from time to time. The date at the top of this page shows when they last
                    changed, and continuing to use the site after a change means you accept the new terms.
                </p>

                <h2>Contact</h2>
                <p>
                    Questions about these terms? Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a> or use
                    our <Link href="/contact/">contact page</Link>.
                </p>
            </div>
        </div>
    );
}
