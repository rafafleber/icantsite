"use client";

import { Check, ChevronLeft, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { formatBRL } from "@/lib/utils";
import { useCart } from "@/stores/cart";
import { Button } from "@/components/ui/Button";

export function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0] ?? "Padrão");
  const [size, setSize] = useState(product.sizes[0] ?? "Único");
  const addItem = useCart((state) => state.addItem);
  const stock = useMemo(() => {
    const variant = product.variants.find((v) => v.color === color && v.size === size);
    return variant?.stock ?? product.stock;
  }, [color, product.stock, product.variants, size]);

  return <div className="mx-auto max-w-[1600px] px-5 py-8 md:px-10 md:py-14">
    <Link href="/shop" className="mb-7 inline-flex items-center gap-2 text-xs font-black uppercase text-zinc-400 hover:text-white"><ChevronLeft className="size-4" />Voltar ao shop</Link>
    <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
      <div className="grid gap-4 sm:grid-cols-2">{product.images.map((image, index) => <div key={`${image}-${index}`} className="relative aspect-[4/5] overflow-hidden bg-zinc-900"><Image src={image} alt={`${product.name} — imagem ${index + 1}`} fill priority={index === 0} className="object-cover" /></div>)}</div>
      <div className="lg:sticky lg:top-36 lg:self-start">
        {product.badge && <span className="inline-block bg-white px-3 py-1 text-[10px] font-black text-black">{product.badge}</span>}
        <h1 className="mt-5 text-4xl font-black uppercase leading-[.95] md:text-6xl">{product.name}</h1>
        <p className="mt-4 text-xs uppercase tracking-[.15em] text-zinc-500">{product.brand} • {product.category}</p>
        <div className="mt-7 flex items-baseline gap-3"><strong className="text-2xl">{formatBRL(product.price)}</strong>{product.compareAtPrice && <span className="text-zinc-500 line-through">{formatBRL(product.compareAtPrice)}</span>}</div>
        <p className="mt-7 leading-7 text-zinc-300">{product.description}</p>
        <fieldset className="mt-8"><legend className="text-xs font-black uppercase tracking-[.12em]">Cor: {color}</legend><div className="mt-3 flex flex-wrap gap-2">{product.colors.map((item) => <button key={item} onClick={() => setColor(item)} className={`min-h-11 border px-4 text-xs font-bold uppercase ${color === item ? "border-white bg-white text-black" : "border-zinc-700"}`}>{item}</button>)}</div></fieldset>
        <fieldset className="mt-7"><legend className="text-xs font-black uppercase tracking-[.12em]">Tamanho: {size}</legend><div className="mt-3 flex flex-wrap gap-2">{product.sizes.map((item) => <button key={item} onClick={() => setSize(item)} className={`grid min-h-11 min-w-12 place-items-center border px-3 text-xs font-bold ${size === item ? "border-white bg-white text-black" : "border-zinc-700"}`}>{item}</button>)}</div></fieldset>
        <div className="mt-8">{product.isPreorder ? <Button href={`/encomendas?produto=${product.id}`} className="w-full">FAZER ENCOMENDA</Button> : <Button disabled={stock <= 0} onClick={() => addItem({ productId: product.id, slug: product.slug, name: product.name, image: product.images[0], color, size, quantity: 1, unitPrice: product.price })} className="w-full">{stock > 0 ? "ADICIONAR AO CARRINHO" : "SEM ESTOQUE"}</Button>}</div>
        {product.isPreorder && <div className="mt-5 border border-zinc-800 p-4 text-sm text-zinc-400"><strong className="block text-white">Produto sob encomenda</strong><p className="mt-2">{product.preorderMessage}</p><p className="mt-1">Prazo: {product.preorderEta}</p></div>}
        <div className="mt-8 grid gap-3 border-t border-zinc-800 pt-7 text-xs uppercase tracking-[.08em] text-zinc-400"><div className="flex items-center gap-3"><ShieldCheck className="size-5 text-white" />Compra e cadastro protegidos</div><div className="flex items-center gap-3"><Truck className="size-5 text-white" />Frete calculado antes da finalização</div><div className="flex items-center gap-3"><Check className="size-5 text-white" />Estoque controlado por variação</div></div>
      </div>
    </div>
  </div>;
}
