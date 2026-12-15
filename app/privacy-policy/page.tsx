import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { contactEmail, legalUpdated, siteName } from "@/data/site";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: `How ${siteName} handles your data: no accounts, no tracking of the names you generate.`,
    alternates: { canonical: "/privacy-policy/" },
};

// Keep this page accurate: update it (and legalUpdated) before adding analytics, ads, cookies or any form that collects data.
export default function PrivacyPage() {
    return (
        <div className="mx-auto max-w-3xl px-4 pt-10">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy/" }]} />
            <h1 className="mt-10 font-display text-4xl font-semibold">Privacy Policy</h1>
            <p className="mt-3 text-sm text-faint">Last updated: {legalUpdated}</p>
            <div className="prose-grimoire mt-6">
                <p>
                    This policy explains what information {siteName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles when you
                    use the site. The short version: we do not ask for an account, and we do not collect personal information
                    through our pages.
                </p>

                <h2>Names you generate</h2>
                <p>Names are generated in your own browser. They are not sent to our server or stored by us.</p>

                <h2>Saved names</h2>
                <p>
                    When you star a name, it is stored in your browser&apos;s local storage so it is still there next time.
                    It never leaves your device. You can remove saved names on any generator page, or clear your
                    browser&apos;s site data to delete them all.
                </p>

                <h2>Cookies</h2>
                <p>
                    We do not use cookies for tracking or advertising. Local storage, described above, is only used to keep
                    your saved names.
                </p>

                <h2>Contacting us</h2>
                <p>
                    The <Link href="/contact/">contact form</Link> does not send or store anything on this site. It opens your
                    own email app with a message ready to send. If you email us, we receive your email address and whatever
                    you write, and we use it only to read and reply to your message. We do not sell it or add you to a
                    mailing list.
                </p>

                <h2>Hosting and server logs</h2>
                <p>
                    Like any website, our hosting provider may keep standard server logs (such as IP address, browser type and
                    the page requested) for security and reliability. These logs are not used to identify you.
                </p>

                <h2>Children</h2>
                <p>
                    The site is suitable for all ages and does not knowingly collect personal information from anyone,
                    including children.
                </p>

                <h2>Your rights</h2>
                <p>
                    Depending on where you live, you may have the right to ask what personal information we hold about you
                    and to have it deleted. Since we hold none beyond emails you choose to send us, just write to us and we
                    will delete your messages on request.
                </p>

                <h2>Changes</h2>
                <p>
                    If this policy changes, the updated version will be posted on this page with a new date at the top.
                </p>

                <h2>Contact</h2>
                <p>
                    Questions about privacy? Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. See also our{" "}
                    <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>.
                </p>
            </div>
        </div>
    );
}
