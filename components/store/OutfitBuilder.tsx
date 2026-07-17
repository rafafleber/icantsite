"use client";

import { Check, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useProducts } from "@/hooks/useProducts";
import type { Product } from "@/lib/types";
import { formatBRL } from "@/lib/utils";
import { useCart } from "@/stores/cart";

const slots = [
  { key: "top", label: "Parte de cima", categories: ["Camisetas", "Moletons"] },
  { key: "bottom", label: "Parte de baixo", categories: ["Calças", "Bermudas"] },
  { key: "shoes", label: "Calçados", categories: ["Calçados", "Tênis"] },
  { key: "accessory", label: "Acessório", categories: ["Acessórios", "Bonés"] }
] as const;

type SlotKey = typeof slots[number]["key"];

export function OutfitBuilder() {
  const { products } = useProducts();
  const addItem = useCart((state) => state.addItem);
  const [selected, setSelected] = useState<Partial<Record<SlotKey, Product>>>({});
  const [message, setMessage] = useState("");
  const available = useMemo(() => products.filter((product) => !product.isPreorder), [products]);
  const total = Object.values(selected).reduce((sum, product) => sum + (product?.price ?? 0), 0);

  function choose(slot: SlotKey, product: Product) {
    setSelected((current) => ({ ...current, [slot]: product }));
    setMessage("");
  }

  function addAll() {
    const items = Object.values(selected).filter(Boolean) as Product[];
    if (!items.length) return setMessage("Selecione pelo menos uma peça.");
    for (const product of items) {
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0] ?? "/demo/product-tee.svg",
        color: product.colors[0] ?? "Padrão",
        size: product.sizes[0] ?? "Único",
        quantity: 1,
        unitPrice: product.price
      });
    }
    setMessage("Outfit adicionado ao carrinho.");
  }

  return <StorefrontShell><section className="min-h-screen px-5 py-14 md:px-10 md:py-20"><div className="mx-auto max-w-[1500px]"><p className="text-xs uppercase tracking-[.22em] text-zinc-500">Monte seu outfit</p><h1 className="mt-4 text-5xl font-black uppercase leading-[.9] md:text-8xl">COMBINE<br/>AS PEÇAS</h1><p className="mt-6 max-w-3xl text-zinc-400">Escolha uma peça de cada grupo. A composição abaixo é uma visualização flat-lay simples e editável; as imagens reais vêm do cadastro dos produtos.</p>
    <div className="mt-12 grid gap-8 xl:grid-cols-[1fr_480px]"><div className="grid gap-10">{slots.map((slot) => { const options = available.filter((product) => slot.categories.includes(product.category as never)); return <section key={slot.key}><div className="flex items-end justify-between"><h2 className="text-xl font-black uppercase">{slot.label}</h2><span className="text-xs text-zinc-500">{selected[slot.key]?.name ?? "Não selecionado"}</span></div><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{options.length ? options.map((product) => <button key={product.id} onClick={() => choose(slot.key, product)} className={`relative text-left outline ${selected[slot.key]?.id === product.id ? "outline-2 outline-white" : "outline-1 outline-zinc-800"}`}><div className="relative aspect-[4/5] bg-zinc-900"><Image src={product.images[0]} alt={product.name} fill className="object-cover"/>{selected[slot.key]?.id === product.id && <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white text-black"><Check className="size-4"/></span>}</div><div className="p-3"><strong className="block text-sm uppercase">{product.name}</strong><span className="mt-2 block text-xs text-zinc-400">{formatBRL(product.price)}</span></div></button>) : <div className="col-span-full border border-dashed border-zinc-800 p-6 text-sm text-zinc-500">Cadastre produtos nas categorias {slot.categories.join(" ou ")} para preencher este grupo.</div>}</div></section>; })}</div>
    <aside className="xl:sticky xl:top-40 xl:self-start"><div className="relative min-h-[690px] overflow-hidden bg-[#e6e3dc] p-6 text-black"><p className="text-xs font-black uppercase tracking-[.2em]">Prévia do outfit</p><div className="relative mt-5 h-[590px]">{selected.accessory && <div className="absolute left-1/2 top-0 h-[115px] w-[150px] -translate-x-1/2 -rotate-3"><Image src={selected.accessory.images[0]} alt="" fill className="object-contain"/></div>}{selected.top && <div className="absolute left-1/2 top-24 h-[240px] w-[280px] -translate-x-1/2 rotate-2"><Image src={selected.top.images[0]} alt="" fill className="object-contain"/></div>}{selected.bottom && <div className="absolute left-1/2 top-[300px] h-[245px] w-[250px] -translate-x-1/2 -rotate-2"><Image src={selected.bottom.images[0]} alt="" fill className="object-contain"/></div>}{selected.shoes && <div className="absolute bottom-0 left-1/2 h-[150px] w-[300px] -translate-x-1/2 rotate-1"><Image src={selected.shoes.images[0]} alt="" fill className="object-contain"/></div>} {!Object.keys(selected).length && <div className="grid h-full place-items-center text-center text-zinc-500">Selecione as peças para montar a composição.</div>}</div></div><div className="border border-zinc-800 p-5"><div className="flex justify-between text-lg"><span>Total</span><strong>{formatBRL(total)}</strong></div><button onClick={addAll} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 bg-white font-black text-black"><ShoppingBag className="size-4"/>ADICIONAR OUTFIT</button>{message&&<p className="mt-3 text-sm text-zinc-400">{message}</p>}</div></aside></div>
  </div></section></StorefrontShell>;
}
