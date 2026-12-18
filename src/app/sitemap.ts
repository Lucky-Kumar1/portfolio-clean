import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { basePath } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}${basePath}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
