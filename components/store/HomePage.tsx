"use client";

import { DynamicSections } from "@/components/store/DynamicSections";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export function HomePage() {
  const { config } = useSiteConfig();
  return <StorefrontShell><DynamicSections config={config} /></StorefrontShell>;
}
