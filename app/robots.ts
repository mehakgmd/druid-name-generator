import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
    // Crawling stays allowed even while the site is noindex: a crawler has to read a page to see its noindex tag.
    return {
        rules: { userAgent: "*", allow: "/" },
        ...(allowIndexing && { sitemap: `${siteUrl}/sitemap.xml` }),
    };
}
