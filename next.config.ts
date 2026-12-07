import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    compiler: {
        styledComponents: true,
    },
    // Allow the post pages to render at request time for their MongoDB reads.
    cacheComponents: false,
    partialPrefetching: false,
    reactCompiler: true,
    turbopack: {
        rules: {
              "app/globals.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
              },
        },
    },
};

export default nextConfig;