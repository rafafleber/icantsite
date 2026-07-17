"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Music2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { FooterConfig } from "@/lib/types";
import { safeExternalHref } from "@/lib/utils";

function InstagramGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

const socialIcons = [InstagramGlyph, Music2, MessageCircle];

export function FooterExperience({ config, brandName }: { config: FooterConfig; brandName: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const logoY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-90, 130]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-14, 18]);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-[#050505] px-5 pb-8 pt-14 text-white md:px-10 md:pt-24">
      <div className="pointer-events-none absolute left-0 top-0 flex whitespace-nowrap text-[clamp(42px,8vw,148px)] font-black uppercase leading-none text-transparent [-webkit-text-stroke:1px_#2d2d2d]">
        <div className="footer-outline-marquee">{Array(8).fill(config.statement).join("   —   ")}</div>
      </div>

      <div className="relative z-10 mx-auto mt-20 grid max-w-[1500px] items-start gap-12 lg:grid-cols-[1fr_300px_1fr] lg:gap-8">
        <div className="grid gap-10 sm:grid-cols-2">
          {config.columns.slice(0, 2).map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-black italic uppercase tracking-[0.08em]">{column.title}</h3>
              <div className="mt-4 grid gap-2 text-xs uppercase tracking-[0.1em] text-zinc-400">
                {column.links.map((link) => <Link key={`${column.title}-${link.label}`} href={link.href} className="w-fit hover:text-white">{link.label}</Link>)}
              </div>
            </div>
          ))}
        </div>

        <motion.div style={{ y: logoY, rotate: logoRotate }} className="order-first mx-auto lg:order-none">
          <Image src={config.logoSrc} alt={`${brandName} símbolo`} width={180} height={320} className="h-52 w-auto object-contain md:h-64" />
        </motion.div>

        <div className="grid gap-10 sm:grid-cols-2 lg:text-right">
          {config.columns.slice(2).map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-black italic uppercase tracking-[0.08em]">{column.title}</h3>
              <div className="mt-4 grid gap-2 text-xs uppercase tracking-[0.1em] text-zinc-400 lg:justify-items-end">
                {column.links.map((link) => <Link key={`${column.title}-${link.label}`} href={link.href} className="w-fit hover:text-white">{link.label}</Link>)}
              </div>
            </div>
          ))}
          <div>
            <h3 className="text-sm font-black italic uppercase tracking-[0.08em]">{config.vipTitle}</h3>
            <p className="mt-4 max-w-xs text-xs uppercase leading-5 tracking-[0.1em] text-zinc-400 lg:ml-auto">{config.vipBody}</p>
            <Link href={config.vipHref} className="mt-3 inline-block text-xs font-black uppercase underline">Entrar</Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-20 flex max-w-[1500px] flex-col items-center gap-8 border-t border-zinc-900 pt-10">
        <div className="flex gap-4">
          {config.socials.map((social, index) => {
            const Icon = socialIcons[index % socialIcons.length];
            return <a key={social.label} href={safeExternalHref(social.href)} target="_blank" rel="noreferrer" aria-label={social.label} className="grid size-11 place-items-center border border-zinc-800 hover:border-white"><Icon className="size-5" /></a>;
          })}
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">{config.email}</p>
        <div className="select-none text-[clamp(82px,18vw,290px)] font-black uppercase leading-[0.72] tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_#171717]">{config.giantWord}</div>
        <p className="text-[10px] uppercase tracking-[0.12em] text-zinc-600">© {new Date().getFullYear()} {brandName}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
