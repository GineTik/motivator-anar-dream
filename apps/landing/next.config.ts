import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import path from "path";

const nextConfig: NextConfig = {
    outputFileTracingRoot: path.resolve(__dirname, "../.."),
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60 * 60 * 24 * 30,
    },
    // The English pages live in [locale] like the others, but their addresses have no prefix.
    redirects: async () => [
        { source: "/en", destination: "/", permanent: true },
        { source: "/en/:path*", destination: "/:path*", permanent: true },
    ],
    rewrites: async () => [
        { source: "/", destination: "/en" },
        { source: "/:page(blog|timer)", destination: "/en/:page" },
        { source: "/blog/:slug", destination: "/en/blog/:slug" },
    ],
};

export default withPayload(nextConfig);
