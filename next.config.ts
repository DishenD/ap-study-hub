import type { NextConfig } from "next";

// Normal builds (npm run dev / build / start) are unchanged.
// With GITHUB_PAGES=true the site is exported as static files into out/,
// served under /<repo name>/ — that's what the GitHub Pages workflow does.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = pages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
