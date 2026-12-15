"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteName } from "@/data/site";
import { Sigil } from "./Sigil";

export type MenuCategory = {
    key: string;
    name: string;
    accent: string;
    items: { href: string; name: string }[];
};

/** Links shown per category in the menus; the rest are one click away on the all-generators page. */
const MENU_ITEMS = 6;

/** `menu` is built on the server (see app/layout.tsx) so generator content never ships to the browser. */
export default function Header({ menu }: { menu: MenuCategory[] }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [mobile, setMobile] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open && !mobile) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                setMobile(false);
                buttonRef.current?.focus();
            }
        };
        const onClick = (e: MouseEvent) => {
            const t = e.target as Node;
            if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onClick);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onClick);
        };
    }, [open, mobile]);

    const close = () => {
        setOpen(false);
        setMobile(false);
    };
    const navLink = (active: boolean) =>
        `font-display text-sm tracking-wider transition-colors ${active ? "text-brand-strong" : "text-muted hover:text-brand-strong"}`;

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-white/65 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-4 sm:px-6 lg:px-10">
                <Link href="/" onClick={close} className="group flex items-center gap-2.5">
                    <Sigil className="h-8 w-8 text-brand transition-transform duration-500 group-hover:rotate-[120deg]" />
                    <span className="whitespace-nowrap font-display text-base font-semibold tracking-wide text-ink sm:text-lg">{siteName}</span>
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-6 md:flex lg:gap-8">
                    <Link href="/" className={navLink(pathname === "/")}>
                        Home
                    </Link>
                    <button
                        ref={buttonRef}
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-controls="mega-menu"
                        className={`flex items-center gap-1.5 ${navLink(pathname.startsWith("/name-generator"))}`}
                    >
                        Name Generators
                        <svg aria-hidden className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 12 12">
                            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </button>
                    <Link href="/about/" className={navLink(pathname.startsWith("/about"))}>
                        About
                    </Link>
                    <Link href="/contact/" className={navLink(pathname.startsWith("/contact"))}>
                        Contact
                    </Link>
                </nav>

                <button
                    type="button"
                    className="p-2 text-ink md:hidden"
                    onClick={() => setMobile((o) => !o)}
                    aria-expanded={mobile}
                    aria-controls="mobile-menu"
                    aria-label={mobile ? "Close menu" : "Open menu"}
                >
                    <svg aria-hidden className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                    </svg>
                </button>
            </div>

            {open && (
                <div id="mega-menu" ref={panelRef} className="absolute inset-x-0 top-full hidden max-h-[80vh] overflow-y-auto border-b border-line bg-surface/95 shadow-[0_30px_60px_-30px_rgb(60_40_120/0.35)] backdrop-blur-md md:block">
                    <div className="mx-auto grid max-w-6xl grid-cols-3 gap-x-6 lg:grid-cols-4 xl:grid-cols-5 gap-y-8 px-4 py-8">
                        {menu.map((c) => (
                            <div key={c.key}>
                                <p className="kicker mb-3" style={{ "--accent": c.accent } as React.CSSProperties}>
                                    {c.name}
                                </p>
                                <ul className="space-y-1.5">
                                    {c.items.slice(0, MENU_ITEMS).map((g) => (
                                        <li key={g.href}>
                                            <Link
                                                href={g.href}
                                                onClick={close}
                                                className={`text-base transition-colors ${pathname.replace(/\/?$/, "/") === g.href ? "text-brand-strong" : "text-muted hover:text-ink"}`}
                                            >
                                                {g.name}
                                            </Link>
                                        </li>
                                    ))}
                                    {c.items.length > MENU_ITEMS && (
                                        <li>
                                            <Link href={`/name-generator/#${c.key}`} onClick={close} className="text-sm font-semibold text-brand hover:text-brand-strong">
                                                All {c.items.length} →
                                            </Link>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-line py-3 text-center">
                        <Link href="/name-generator/" onClick={close} className="font-display text-xs tracking-[0.2em] uppercase text-brand hover:text-brand-strong">
                            View all generators →
                        </Link>
                    </div>
                </div>
            )}

            {mobile && (
                <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line bg-surface/95 px-4 pb-8 backdrop-blur-md md:hidden">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 py-4">
                        <Link href="/" onClick={close} className={navLink(pathname === "/")}>Home</Link>
                        <Link href="/name-generator/" onClick={close} className={navLink(pathname === "/name-generator" || pathname === "/name-generator/")}>All Generators</Link>
                        <Link href="/about/" onClick={close} className={navLink(pathname.startsWith("/about"))}>About</Link>
                        <Link href="/contact/" onClick={close} className={navLink(pathname.startsWith("/contact"))}>Contact</Link>
                    </div>
                    {menu.map((c) => (
                        <div key={c.key} className="border-t border-line py-4">
                            <p className="kicker mb-2" style={{ "--accent": c.accent } as React.CSSProperties}>
                                {c.name}
                            </p>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                                {c.items.slice(0, MENU_ITEMS).map((g) => (
                                    <li key={g.href}>
                                        <Link href={g.href} onClick={close} className="block py-1 text-muted hover:text-ink">
                                            {g.name}
                                        </Link>
                                    </li>
                                ))}
                                {c.items.length > MENU_ITEMS && (
                                    <li>
                                        <Link href={`/name-generator/#${c.key}`} onClick={close} className="block py-1 font-semibold text-brand">
                                            All {c.items.length} →
                                        </Link>
                                    </li>
                                )}
                            </ul>
                        </div>
                    ))}
                </nav>
            )}
        </header>
    );
}
