import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: required for GitHub Pages and served by nginx in Docker.
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
