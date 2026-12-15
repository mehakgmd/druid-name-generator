import Link from "next/link";
import { siteUrl } from "@/data/site";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
    return (
        <>
            <nav aria-label="Breadcrumb" className="text-sm text-faint">
                <ol className="flex flex-wrap items-center gap-2">
                    {items.map((c, i) => (
                        <li key={c.href} className="flex items-center gap-2">
                            {i > 0 && <span aria-hidden className="text-brand-soft">◆</span>}
                            {i === items.length - 1 ? (
                                <span aria-current="page" className="text-muted">{c.name}</span>
                            ) : (
                                <Link href={c.href} className="hover:text-ink">{c.name}</Link>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: items.map((c, i) => ({
                        "@type": "ListItem",
                        position: i + 1,
                        name: c.name,
                        item: siteUrl + c.href,
                    })),
                }}
            />
        </>
    );
}
