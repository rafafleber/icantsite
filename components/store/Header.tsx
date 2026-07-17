"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HeaderConfig } from "@/lib/types";
import { useCart } from "@/stores/cart";
import { SearchOverlay } from "@/components/store/SearchOverlay";

export function Header({ config }: { config: HeaderConfig }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { items, openDrawer } = useCart();
  const reduceMotion = useReducedMotion();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const animationClass = !config.logo.animationEnabled || reduceMotion
    ? ""
    : config.logo.animation === "flipY"
      ? "logo-flip-y"
      : config.logo.animation === "spin"
        ? "logo-spin"
        : config.logo.animation === "float"
          ? "logo-float"
          : "";

  return (
    <>
      {config.promoEnabled && <div className="promo-marquee" style={{ background: "#050505", color: "#fff" }}><div>{Array(5).fill(config.promoText).join("     •     ")}</div></div>}
      <header className={config.sticky ? "sticky top-0 z-50" : "relative z-50"} style={{ background: config.background, color: config.textColor }}>
        <div className="relative mx-auto flex items-center justify-between px-4 md:px-8" style={{ height: config.height }}>
          <button aria-label="Abrir menu" onClick={() => setMenuOpen(true)} className="grid size-12 place-items-center"><Menu className="size-8" /></button>
          <Link href="/" aria-label="Página inicial" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 [perspective:700px]">
            <Image src={config.logo.src} alt={config.logo.alt} width={config.logo.width} height={config.logo.height} priority className={`${animationClass} max-h-[82px] w-auto object-contain`} style={{ animationDuration: `${config.logo.duration}s` }} />
          </Link>
          <div className="flex items-center gap-1 md:gap-2">
            <button aria-label="Buscar" onClick={() => setSearchOpen(true)} className="grid size-12 place-items-center"><Search className="size-7" /></button>
            <Link href="/conta" aria-label="Minha conta" className="hidden size-12 place-items-center sm:grid"><UserRound className="size-6" /></Link>
            <button aria-label={`Carrinho com ${count} itens`} onClick={openDrawer} className="relative grid size-12 place-items-center"><ShoppingBag className="size-7" />{count > 0 && <span className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-black text-[10px] text-white">{count}</span>}</button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button className="fixed inset-0 z-[100] bg-black/65" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.nav className="fixed left-0 top-0 z-[110] flex h-dvh w-[min(430px,90vw)] flex-col bg-white p-6 text-black" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} aria-label="Menu principal">
              <div className="flex items-center justify-between"><strong className="text-2xl">ICANT</strong><button aria-label="Fechar" className="grid size-11 place-items-center" onClick={() => setMenuOpen(false)}><X /></button></div>
              <div className="mt-12 grid gap-1">
                {config.menuItems.map((item, index) => <Link key={`${item.href}-${index}`} href={item.href} onClick={() => setMenuOpen(false)} className="border-b border-zinc-200 py-5 text-2xl font-black uppercase transition hover:pl-3">{item.label}</Link>)}
              </div>
              <p className="mt-auto text-xs uppercase tracking-[0.18em] text-zinc-500">CANT? MAKE IT CAN.</p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
