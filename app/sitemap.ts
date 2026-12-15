import type { MetadataRoute } from "next";
import { generatorPath, generators } from "@/data/generators";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["/", "/name-generator/", "/about/", "/contact/", "/privacy-policy/", "/terms-and-conditions/"];
    return [
        ...pages.map((p) => ({ url: siteUrl + p, priority: p === "/" ? 1 : 0.5 })),
        ...generators.map((g) => ({ url: siteUrl + generatorPath(g.slug), priority: 0.8 })),
    ];
}
