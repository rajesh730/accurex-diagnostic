import type { MetadataRoute } from "next";
import { navigation } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.map(({ href }) => ({ url: new URL(href, siteUrl).toString() }));
}
