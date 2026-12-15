import type { NextConfig } from "next";

/** Old /names/{mythology} URLs from the first version of the site, moved to the new generator pages. */
const legacyNames: Record<string, string> = {
  greek: "greek-names",
  norse: "norse-names",
  egyptian: "ancient-egyptian-names",
  chinese: "chinese-names",
  celtic: "celtic-names",
  hindu: "hindu-names",
  aztec: "aztec-names",
  japanese: "japanese-names",
};

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  async redirects() {
    return Object.entries(legacyNames).map(([from, to]) => ({
      source: `/names/${from}`,
      destination: `/name-generator/${to}/`,
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
