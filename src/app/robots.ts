import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { basePath } from "@/lib/paths";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "" }],
    sitemap: `${siteUrl}${basePath}/sitemap.xml`,
    host: siteUrl,
  };
}
