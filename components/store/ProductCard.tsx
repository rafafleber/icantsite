"use client";

import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatBRL } from "@/lib/utils";
import { useCart } from "@/stores/cart";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const color = product.colors[0] ?? "Padrão";
  const size = product.sizes[0] ?? "Único";

  return (
    <motion.article className="group relative min-w-0" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }}>
      <Link href={`/produto/${product.slug}`} className="block overflow-hidden bg-zinc-900">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src={product.images[0] ?? "/demo/product-tee.svg"} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
          {product.badge && <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-black text-black">{product.badge}</span>}
          <button aria-label={`Favoritar ${product.name}`} className="absolute right-3 top-3 grid size-10 place-items-center bg-black/55 text-white backdrop-blur"><Heart className="size-4" /></button>
        </div>
      </Link>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/produto/${product.slug}`} className="font-black uppercase leading-tight hover:underline">{product.name}</Link>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-500">{product.category}</p>
          </div>
          {!product.isPreorder && <button aria-label={`Adicionar ${product.name} ao carrinho`} onClick={() => addItem({ productId: product.id, slug: product.slug, name: product.name, image: product.images[0] ?? "/demo/product-tee.svg", color, size, quantity: 1, unitPrice: product.price })} className="grid size-10 shrink-0 place-items-center border border-zinc-700 transition hover:bg-white hover:text-black"><ShoppingBag className="size-4" /></button>}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <strong>{formatBRL(product.price)}</strong>
          {product.compareAtPrice && <span className="text-sm text-zinc-500 line-through">{formatBRL(product.compareAtPrice)}</span>}
        </div>
      </div>
    </motion.article>
  );
}
