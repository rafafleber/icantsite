"use client";

import { SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/store/ProductCard";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useProducts } from "@/hooks/useProducts";

export function ShopClient() {
  const params = useSearchParams();
  const initialCategory = params.get("categoria") ?? "Todos";
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("relevance");
  const { products, loading } = useProducts();
  const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = useMemo(() => {
    let rows = category === "Todos" ? [...products] : products.filter((p) => p.category === category);
    if (sort === "low") rows.sort((a, b) => a.price - b.price);
    if (sort === "high") rows.sort((a, b) => b.price - a.price);
    if (sort === "new") rows.sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    return rows;
  }, [category, products, sort]);

  return <StorefrontShell><section className="min-h-screen px-5 py-12 md:px-10 md:py-20"><div className="mx-auto max-w-[1600px]"><p className="text-xs uppercase tracking-[.22em] text-zinc-500">Catálogo</p><h1 className="mt-3 text-5xl font-black uppercase md:text-8xl">SHOP</h1><div className="mt-10 flex flex-col gap-4 border-y border-zinc-800 py-4 md:flex-row md:items-center md:justify-between"><div className="flex items-center gap-2 overflow-x-auto pb-1">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`min-h-10 shrink-0 border px-4 text-xs font-black uppercase ${category === item ? "border-white bg-white text-black" : "border-zinc-700"}`}>{item}</button>)}</div><label className="flex items-center gap-3 text-xs font-black uppercase"><SlidersHorizontal className="size-4" /><select value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-10 bg-black px-3 outline outline-1 outline-zinc-700"><option value="relevance">Relevância</option><option value="low">Menor preço</option><option value="high">Maior preço</option><option value="new">Novidades</option></select></label></div>{loading ? <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{Array(8).fill(null).map((_, i) => <div key={i} className="skeleton aspect-[4/5]" />)}</div> : <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>}</div></section></StorefrontShell>;
}
