"use client";

import { DefaultSeo } from "next-seo";
import { defaultSEO } from "@/lib/seo.config";

export function SEO() {
  return <DefaultSeo {...defaultSEO} />;
}