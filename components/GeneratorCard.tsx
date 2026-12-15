import Link from "next/link";
import { getCategory } from "@/data/categories";
import { generatorPath, shortLabel } from "@/data/generators";
import type { Generator } from "@/data/types";

/** Card with an illuminated-manuscript style initial instead of an image. */
export function GeneratorCard({ g, featured = false }: { g: Generator; featured?: boolean }) {
    const c = getCategory(g.category);
    return (
        <Link
            href={generatorPath(g.slug)}
            style={{ "--accent": c.accent } as React.CSSProperties}
            className="frame frame-sm group flex items-center gap-4 rounded-sm p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2"
        >
            <span
                aria-hidden
                className={`flex shrink-0 items-center justify-center rounded-sm border border-line bg-canvas font-display font-semibold text-[var(--accent)] transition-colors group-hover:border-[color:var(--accent)] ${featured ? "h-16 w-16 text-4xl" : "h-12 w-12 text-2xl"}`}
            >
                {g.name.replace(/^DnD /, "")[0]}
            </span>
            <span className="min-w-0">
                <span className="block font-display text-base font-semibold text-ink group-hover:text-brand-strong">
                    {shortLabel(g)}
                </span>
                <span className="block truncate text-sm text-faint">{g.intro}</span>
            </span>
        </Link>
    );
}
