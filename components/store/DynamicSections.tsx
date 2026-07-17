"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CanvasElement, SiteConfig, SiteSection } from "@/lib/types";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/Button";
import { NewsletterSignup } from "@/components/store/NewsletterSignup";

function SectionTitle({ section }: { section: SiteSection }) {
  if (!section.title && !section.subtitle) return null;
  return <div className="mb-8 flex flex-col gap-2 md:mb-12"><h2 className="text-3xl font-black uppercase md:text-5xl">{section.title}</h2>{section.subtitle && <p className="max-w-2xl text-sm uppercase leading-6 tracking-[0.12em] opacity-60">{section.subtitle}</p>}</div>;
}

function CanvasItem({ item }: { item: CanvasElement }) {
  const style: React.CSSProperties = {
    left: `${item.x}%`, top: `${item.y}%`, width: `${item.width}%`, height: `${item.height}%`, opacity: item.opacity,
    transform: `rotate(${item.rotation}deg)`, zIndex: item.zIndex, color: item.color, background: item.background,
    borderColor: item.borderColor, borderRadius: item.borderRadius, fontSize: item.fontSize, fontWeight: item.fontWeight,
    textAlign: item.align
  };
  const className = `absolute overflow-hidden canvas-animation-${item.animation}`;
  if (item.type === "image" || item.type === "logo") return <div className={className} style={style}><Image src={item.src || "/brand/logo-symbol.png"} alt={item.name} fill className="object-contain" /></div>;
  if (item.type === "button") return <Link className={`${className} grid place-items-center border px-4 text-center font-bold uppercase`} style={style} href={item.href || "#"}>{item.content || "Botão"}</Link>;
  if (item.type === "shape") return <div className={className} style={style} />;
  return <div className={`${className} flex items-center`} style={style}>{item.content}</div>;
}

export function DynamicSections({ config }: { config: SiteConfig }) {
  const { products } = useProducts();
  const sorted = [...config.sections].filter((section) => section.enabled).sort((a, b) => a.order - b.order);

  return <>
    {sorted.map((section) => {
      const commonStyle = { background: section.background, color: section.textColor };
      if (section.type === "hero") return (
        <section key={section.id} className="relative isolate flex min-h-[620px] items-end overflow-hidden md:min-h-[760px]" style={{ ...commonStyle, minHeight: section.minHeight }}>
          {section.image && <Image src={section.image} alt="" fill priority className="-z-20 object-cover" />}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/55 to-transparent" />
          <motion.div className="w-full px-5 pb-16 md:px-12 md:pb-24 lg:px-[7vw]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-zinc-300">{section.subtitle}</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(52px,8vw,132px)] font-black uppercase leading-[0.82] tracking-[-0.06em]">{section.title}</h1>
            <p className="mt-7 max-w-xl text-sm uppercase leading-6 tracking-[0.12em] text-zinc-300">{section.body}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href={section.buttonHref}>{section.buttonLabel}<ArrowRight className="size-4" /></Button><Button href="/encomendas" variant="outline">FAÇA SUA ENCOMENDA</Button></div>
          </motion.div>
        </section>
      );

      if (section.type === "categoryGrid") {
        const categories = ["Camisetas", "Calças", "Moletons", "Acessórios", "Calçados", "Bonés", "Sale"];
        return <section key={section.id} className="px-5 py-16 md:px-10 md:py-24" style={commonStyle}><div className="mx-auto max-w-[1600px]"><SectionTitle section={section} /><div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-7">{categories.map((category, index) => <Link key={category} href={`/shop?categoria=${encodeURIComponent(category)}`} className="group relative aspect-[4/3] overflow-hidden border border-white/10 bg-zinc-900 p-4"><div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#333,transparent_55%)] transition duration-500 group-hover:scale-110" /><span className="relative z-10 flex h-full items-end text-sm font-black uppercase">{category}</span><span className="absolute right-3 top-3 text-xs opacity-40">0{index + 1}</span></Link>)}</div></div></section>;
      }

      if (section.type === "productGrid") return <section key={section.id} className="px-5 py-16 md:px-10 md:py-24" style={commonStyle}><div className="mx-auto max-w-[1600px]"><SectionTitle section={section} /><div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{products.filter((p) => p.featured && !p.isPreorder).slice(0, section.productLimit ?? 8).map((product) => <ProductCard product={product} key={product.id} />)}</div></div></section>;

      if (section.type === "preorderPromo") return <section key={section.id} className="grid min-h-[620px] overflow-hidden lg:grid-cols-2" style={commonStyle}><div className="relative min-h-[420px]">{section.image && <Image src={section.image} alt="" fill className="object-cover" />}</div><div className="flex items-center px-6 py-16 md:px-14"><motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><p className="text-xs font-bold uppercase tracking-[0.25em] opacity-50">ENCOMENDAS ICANT</p><h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] md:text-7xl">{section.title}</h2><p className="mt-7 max-w-xl leading-7 opacity-70">{section.body}</p><Button href={section.buttonHref} className="mt-8">{section.buttonLabel}</Button></motion.div></div></section>;

      if (section.type === "marquee") return <section key={section.id} className="overflow-hidden border-y border-white/10 py-12" style={commonStyle}><div className="statement-marquee whitespace-nowrap text-[clamp(50px,9vw,150px)] font-black uppercase leading-none text-transparent [-webkit-text-stroke:1px_currentColor]">{Array(8).fill(section.title).join("   —   ")}</div></section>;

      if (section.type === "newsletter") return <section key={section.id} className="px-5 py-20 md:px-10 md:py-28" style={commonStyle}><div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1fr] md:items-end"><div><h2 className="text-4xl font-black uppercase md:text-6xl">{section.title}</h2><p className="mt-4 max-w-xl text-sm uppercase leading-6 tracking-[0.1em] opacity-60">{section.subtitle}</p></div><NewsletterSignup /></div></section>;

      if (section.type === "customCanvas") return <section key={section.id} className="relative overflow-hidden" style={{ ...commonStyle, minHeight: section.minHeight ?? 600 }}>{section.elements?.map((item) => <CanvasItem key={item.id} item={item} />)}</section>;

      if (section.type === "mediaBanner") return <section key={section.id} className="relative min-h-[560px] overflow-hidden" style={commonStyle}>{section.image && <Image src={section.image} alt="" fill className="object-cover" />}<div className="absolute inset-0 bg-black/35"/><div className="relative z-10 flex min-h-[560px] items-end p-8 md:p-16"><div><SectionTitle section={section}/>{section.buttonLabel && <Button href={section.buttonHref}>{section.buttonLabel}</Button>}</div></div></section>;

      if (section.type === "spacer") return <div key={section.id} style={{ height: section.minHeight ?? 80, background: section.background }} />;
      return null;
    })}
  </>;
}
