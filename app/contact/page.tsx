import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { contactEmail, siteName } from "@/data/site";

export const metadata: Metadata = {
    title: "Contact Us",
    description: `Suggest a new name generator, report a problem or say hello to the ${siteName} team.`,
    alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
    return (
        <div className="mx-auto max-w-2xl px-4 pt-10">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact Us", href: "/contact/" }]} />
            <h1 className="mt-10 font-display text-4xl font-semibold">Contact Us</h1>
            <div className="prose-grimoire mt-6">
                <p>
                    Want a generator we don&apos;t have yet, found a name that doesn&apos;t fit, or spotted something broken?
                    We read every message and use your ideas to decide what to build next.
                </p>
                <p>
                    Fill in the form and it will open your email app with the message ready to send. Nothing is stored on
                    this site, as explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.
                </p>
            </div>
            <ContactForm email={contactEmail} />
        </div>
    );
}
