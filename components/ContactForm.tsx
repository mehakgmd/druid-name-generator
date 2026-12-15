"use client";

import { useState } from "react";
import { copyText } from "@/lib/clipboard";

const TOPICS = [
    "Suggest a new generator",
    "Report a name or a mistake",
    "Something isn't working",
    "Other",
];

/** No backend: the form builds an email and opens it in the visitor's own mail app, so nothing is stored here. */
export function ContactForm({ email }: { email: string }) {
    const [topic, setTopic] = useState(TOPICS[0]);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [copied, setCopied] = useState(false);

    const field =
        "mt-2 w-full rounded-lg border border-line-strong bg-white/80 px-4 py-3 text-ink placeholder:text-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft/50";
    const label = "block text-sm font-semibold text-ink";

    function send(e: React.FormEvent) {
        e.preventDefault();
        const body = name.trim() ? `${message.trim()}\n\n— ${name.trim()}` : message.trim();
        const href = `mailto:${email}?subject=${encodeURIComponent(`[${topic}] Druid Name Generator`)}&body=${encodeURIComponent(body)}`;
        window.location.href = href;
    }

    async function copyEmail() {
        if (await copyText(email)) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }

    return (
        <form onSubmit={send} className="frame mt-8 space-y-6 p-6 sm:p-8">
            <div>
                <label htmlFor="c-topic" className={label}>What is it about?</label>
                <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
                    {TOPICS.map((t) => (
                        <option key={t}>{t}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="c-name" className={label}>
                    Your name <span className="font-normal text-faint">(optional)</span>
                </label>
                <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
            </div>
            <div>
                <label htmlFor="c-msg" className={label}>Message</label>
                <textarea
                    id="c-msg"
                    required
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Which generator, and what would you like to see?"
                    className={field}
                />
            </div>
            <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-brand-soft via-pink to-coral px-6 py-3.5 text-sm font-semibold tracking-[0.1em] uppercase sm:text-base sm:tracking-[0.15em] text-ink shadow-[0_12px_30px_-12px_rgb(239_122_133/0.8)] transition-shadow hover:shadow-[0_16px_36px_-12px_rgb(107_70_254/0.6)]"
            >
                Open in my email app
            </button>
            <p className="text-center text-sm text-muted">
                No email app? Write to{" "}
                <a href={`mailto:${email}`} className="font-semibold text-brand hover:text-brand-strong">{email}</a>{" "}
                <button type="button" onClick={copyEmail} className="ml-1 text-xs font-semibold tracking-[0.15em] uppercase text-faint hover:text-ink">
                    {copied ? "Copied" : "Copy"}
                </button>
                <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
            </p>
        </form>
    );
}
