"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Gender, GenderChoice, GeneratorConfig } from "@/data/types";
import { generateNames, gendersOf, type GeneratedName } from "@/lib/generate";
import { mulberry32 } from "@/lib/random";
import { copyText } from "@/lib/clipboard";
import { clearFavorites, removeFavorite, toggleFavorite, useFavorites } from "@/lib/favorites";

type Props = {
    configs: GeneratorConfig[];
    /** Seed for the first list, so the server and the browser render the same names. */
    seed: number;
    /** Names in the first list; also the default of the "How many" choice. */
    count: number;
    /** Show which generator each name came from (used on the mixed home page generator). */
    showSource?: boolean;
};

const GENDERS: { value: GenderChoice; label: string; hint: string }[] = [
    { value: "random", label: "Random", hint: "A mix of everything" },
    { value: "male", label: "Male", hint: "Masculine names" },
    { value: "female", label: "Female", hint: "Feminine names" },
];

const COUNTS = [6, 12, 24];

/** Dot colour and label for each name's gender. */
const GENDER_TAG: Record<Gender, { dot: string; label: string }> = {
    male: { dot: "bg-brand", label: "Male" },
    female: { dot: "bg-pink", label: "Female" },
    neutral: { dot: "bg-brand-soft", label: "Any" },
};

const btnBase = "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft";

export default function NameGenerator({ configs, seed, count, showSource = false }: Props) {
    const hasGender = useMemo(
        () => configs.some((c) => gendersOf(c).some((g) => g === "male" || g === "female")),
        [configs],
    );
    const [gender, setGender] = useState<GenderChoice>("random");
    const [howMany, setHowMany] = useState(count);
    const [names, setNames] = useState<GeneratedName[]>(() => generateNames(configs, "random", count, mulberry32(seed)));
    const [batch, setBatch] = useState(0);
    const [copied, setCopied] = useState<string | null>(null);
    const [status, setStatus] = useState("");
    const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const favorites = useFavorites();
    const saved = useMemo(() => new Set(favorites.map((f) => f.name)), [favorites]);

    const regenerate = (g = gender, n = howMany) => {
        setNames(generateNames(configs, g, n, Math.random));
        setBatch((b) => b + 1);
        setStatus(`${n} new names generated.`);
    };

    const chooseGender = (g: GenderChoice) => {
        setGender(g);
        regenerate(g, howMany);
    };

    const chooseCount = (n: number) => {
        setHowMany(n);
        regenerate(gender, n);
    };

    const copy = async (text: string, key: string) => {
        const ok = await copyText(text);
        setStatus(ok ? "Copied to clipboard." : "Could not copy. Select the name and copy it manually.");
        if (!ok) return;
        setCopied(key);
        clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => setCopied(null), 1500);
    };

    const label = "mb-3 font-display text-xs font-semibold tracking-[0.18em] uppercase text-faint";

    return (
        <div>
            <div className="frame overflow-hidden rounded-sm lg:grid lg:grid-cols-[17rem_1fr]">
                {/* Options */}
                <aside className="flex flex-col gap-6 border-b border-line bg-gradient-to-b from-[#f4eeff]/80 via-[#fdf3fa]/70 to-transparent p-5 sm:p-6 lg:border-r lg:border-b-0">
                    {hasGender && (
                        <div>
                            <p id="gender-label" className={label}>Gender</p>
                            <div role="group" aria-labelledby="gender-label" className="grid grid-cols-3 gap-2 lg:grid-cols-1">
                                {GENDERS.map((o) => {
                                    const active = gender === o.value;
                                    return (
                                        <button
                                            key={o.value}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => chooseGender(o.value)}
                                            className={`${btnBase} flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-sm font-semibold lg:flex-row lg:gap-3 lg:px-3 lg:text-left ${
                                                active
                                                    ? "border-[#ef6b98] bg-gradient-to-r from-[#f56fa5] to-[#ea6787] text-white shadow-[0_10px_24px_-14px_rgb(234_103_135/0.9)]"
                                                    : "border-line bg-white/70 text-muted hover:border-line-strong hover:text-ink"
                                            }`}
                                        >
                                            <span
                                                aria-hidden
                                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${active ? "bg-white/20" : "bg-surface-2 text-brand"}`}
                                            >
                                                <GenderIcon value={o.value} />
                                            </span>
                                            <span>
                                                {o.label}
                                                <span className={`hidden text-xs font-normal lg:block ${active ? "text-white/90" : "text-faint"}`}>{o.hint}</span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div>
                        <p id="count-label" className={label}>How many</p>
                        <div role="group" aria-labelledby="count-label" className="grid grid-cols-3 gap-1 rounded-lg border border-line bg-white/70 p-1">
                            {COUNTS.map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    aria-pressed={howMany === n}
                                    onClick={() => chooseCount(n)}
                                    className={`${btnBase} rounded-md py-1.5 text-sm font-semibold ${howMany === n ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
                                >
                                    {n}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => regenerate()}
                        className={`${btnBase} group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-soft via-pink to-coral py-3.5 text-sm font-semibold tracking-[0.12em] uppercase text-ink shadow-[0_12px_30px_-12px_rgb(239_122_133/0.8)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgb(107_70_254/0.6)] active:translate-y-0 sm:text-base`}
                    >
                        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16.5 7.5A7 7 0 0 0 4 5.5M3.5 12.5A7 7 0 0 0 16 14.5" />
                            <path d="M4 2.5v3h3M16 17.5v-3h-3" />
                        </svg>
                        Generate
                    </button>

                    <p className="mt-auto hidden rounded-lg border border-dashed border-line-strong bg-white/50 p-3 text-sm leading-relaxed text-muted lg:block">
                        <span className="font-semibold text-brand">Tip:</span> star the names you like. They stay saved in
                        this browser, so you can collect a shortlist across generators.
                    </p>
                </aside>

                {/* Results */}
                <div className="p-4 sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-muted">
                            <span className="font-semibold text-ink">{names.length} names</span>
                            {hasGender && gender !== "random" && <> · {gender}</>}
                        </p>
                        <button
                            type="button"
                            onClick={() => copy(names.map((n) => n.name).join("\n"), "__all__")}
                            className={`${btnBase} flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-muted hover:border-brand hover:text-brand-strong`}
                        >
                            <CopyIcon done={copied === "__all__"} />
                            {copied === "__all__" ? "Copied" : "Copy all"}
                        </button>
                    </div>

                    <ul key={batch} className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {names.map((n, i) => {
                            const isSaved = saved.has(n.name);
                            const isCopied = copied === n.name;
                            const tag = GENDER_TAG[n.gender];
                            return (
                                <li
                                    key={n.name}
                                    className={`rise grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5 rounded-xl border bg-white/75 px-3 py-2.5 transition-all [grid-template-areas:'num_name_actions''num_tag_actions'] sm:content-between sm:gap-y-3 sm:p-4 sm:[grid-template-areas:'num_name_name''._tag_actions'] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgb(107_70_254/0.6)] ${
                                        isCopied ? "border-brand" : "border-line hover:border-line-strong"
                                    }`}
                                    style={{ animationDelay: `${i * 25}ms` }}
                                >
                                    <span aria-hidden className="self-start pt-1.5 font-display text-[0.65rem] font-semibold tabular-nums text-faint [grid-area:num] sm:pt-2">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <p className="text-lg leading-snug font-medium break-words text-ink [grid-area:name] sm:text-xl">{n.name}</p>
                                    <span className="flex min-w-0 items-center gap-1.5 text-sm text-faint [grid-area:tag]">
                                        <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${tag.dot}`} />
                                        {showSource ? (
                                            <Link href={`/name-generator/${n.slug}/`} className="truncate hover:text-brand">
                                                {n.source}
                                            </Link>
                                        ) : (
                                            <span>{tag.label}</span>
                                        )}
                                    </span>
                                    <span className="flex shrink-0 gap-1 [grid-area:actions]">
                                        <button
                                            type="button"
                                            onClick={() => toggleFavorite({ name: n.name, slug: n.slug, source: n.source })}
                                            aria-pressed={isSaved}
                                            aria-label={isSaved ? `Remove ${n.name} from saved names` : `Save ${n.name}`}
                                            title={isSaved ? "Saved" : "Save"}
                                            className={`${btnBase} flex h-8 w-8 items-center justify-center rounded-lg ${isSaved ? "bg-blush/50 text-brand-strong" : "text-faint hover:bg-surface-2 hover:text-brand"}`}
                                        >
                                            <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
                                                <path d="M10 2.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7z" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => copy(n.name, n.name)}
                                            aria-label={`Copy ${n.name}`}
                                            title={isCopied ? "Copied" : "Copy"}
                                            className={`${btnBase} flex h-8 w-8 items-center justify-center rounded-lg ${isCopied ? "bg-brand text-white" : "text-faint hover:bg-surface-2 hover:text-brand"}`}
                                        >
                                            <CopyIcon done={isCopied} />
                                        </button>
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    <p aria-live="polite" className="sr-only">
                        {status}
                    </p>
                </div>
            </div>

            {favorites.length > 0 && (
                <section aria-labelledby="saved-heading" className="mt-5 rounded-xl border border-dashed border-line-strong bg-white/50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 id="saved-heading" className="flex items-center gap-2 font-display text-sm font-semibold tracking-[0.15em] uppercase text-brand">
                            <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                                <path d="M10 2.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7z" />
                            </svg>
                            Your saved names ({favorites.length})
                        </h2>
                        <div className="flex gap-4 text-xs font-semibold tracking-[0.12em] uppercase">
                            <button type="button" onClick={() => copy(favorites.map((f) => f.name).join("\n"), "__saved__")} className="text-muted hover:text-brand-strong">
                                {copied === "__saved__" ? "Copied ✓" : "Copy all"}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (confirm("Remove all saved names?")) clearFavorites();
                                }}
                                className="text-faint hover:text-red-700"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {favorites.map((f) => (
                            <li key={f.name} className="flex items-center gap-1 rounded-full border border-line bg-white/80 py-1 pr-1 pl-3 text-base">
                                <span>{f.name}</span>
                                <span className="text-sm text-faint">· {f.source}</span>
                                <button
                                    type="button"
                                    onClick={() => removeFavorite(f.name)}
                                    aria-label={`Remove ${f.name}`}
                                    className="flex h-6 w-6 items-center justify-center rounded-full text-faint hover:bg-surface-2 hover:text-ink"
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}

function CopyIcon({ done }: { done: boolean }) {
    return (
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {done ? (
                <path d="M4 10.5l4 4 8-9" />
            ) : (
                <>
                    <rect x="7" y="7" width="10" height="10" rx="1.5" />
                    <path d="M13 7V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13H7" />
                </>
            )}
        </svg>
    );
}

function GenderIcon({ value }: { value: GenderChoice }) {
    const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
    return (
        <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4">
            {value === "random" && <path d="M10 2c.4 4 3.6 7.6 8 8-4.4.4-7.6 4-8 8-.4-4-3.6-7.6-8-8 4.4-.4 7.6-4 8-8z" fill="currentColor" />}
            {value === "male" && (
                <g {...p}>
                    <circle cx="8" cy="12" r="5" />
                    <path d="M11.5 8.5L17 3M12.5 3H17v4.5" />
                </g>
            )}
            {value === "female" && (
                <g {...p}>
                    <circle cx="10" cy="7.5" r="5" />
                    <path d="M10 12.5V18M7 15.5h6" />
                </g>
            )}
        </svg>
    );
}
