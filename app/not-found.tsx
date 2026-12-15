import Link from "next/link";
import { Sigil } from "@/components/Sigil";

export default function NotFound() {
    return (
        <div className="mx-auto max-w-xl px-4 pt-24 text-center">
            <Sigil className="mx-auto h-16 w-16 text-brand-soft" />
            <p className="kicker mt-8">404</p>
            <h1 className="mt-3 font-display text-4xl font-semibold">This page has vanished</h1>
            <p className="mt-4 text-xl text-muted">Perhaps a wizard misplaced it. Try one of the generators instead.</p>
            <Link
                href="/name-generator/"
                className="mt-8 inline-block rounded-sm border border-brand px-6 py-3 font-display text-sm tracking-[0.2em] uppercase text-brand-strong hover:border-ink hover:bg-ink hover:text-canvas"
            >
                All generators
            </Link>
        </div>
    );
}
