"use client";

import { CartDrawer } from "@/components/store/CartDrawer";
import { FooterExperience } from "@/components/store/FooterExperience";
import { Header } from "@/components/store/Header";
import { LogoLoader } from "@/components/store/LogoLoader";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export function StorefrontShell({ children, showFooter = true }: { children: React.ReactNode; showFooter?: boolean }) {
  const { config } = useSiteConfig();
  return <div style={{ background: config.theme.background, color: config.theme.foreground, fontFamily: config.theme.fontBody }}>
    <LogoLoader config={config.loader} />
    <Header config={config.header} />
    <CartDrawer />
    <main>{children}</main>
    {showFooter && <FooterExperience config={config.footer} brandName={config.brandName} />}
  </div>;
}
