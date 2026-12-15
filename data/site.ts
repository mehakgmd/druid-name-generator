export const siteName = "Druid Name Generator";

/** Set NEXT_PUBLIC_SITE_URL to the live domain before deploying (used for sitemap, canonical URLs and social cards). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteDescription =
    "Free fantasy name generators for druids, wizards, elves, gods, monsters and mythic cultures. Built for DnD, Pathfinder, novels and games.";

export const NAMES_PER_CLICK = 12;

/**
 * Inbox for the Contact page. Set NEXT_PUBLIC_CONTACT_EMAIL to a real, monitored address before deploying;
 * otherwise it falls back to contact@ the site's domain, which must then exist.
 */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? `contact@${new URL(siteUrl).hostname}`;

/** Shown on the legal pages. Update it whenever the Privacy Policy or Terms change. */
export const legalUpdated = "15 December 2026";

/**
 * Search engines are told not to index the site (noindex, nofollow) until this is turned on.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true when the site is ready to appear in Google.
 */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
