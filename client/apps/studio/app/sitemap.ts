import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/work/ui-ux", "/work/branding", "/contact", "/privacy"].map((path) => ({
    url: `${SITE.url}${path}`,
  }));
}
