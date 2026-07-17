"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { formatBRL } from "@/lib/utils";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [term, setTerm] = useState("");
  const { products } = useProducts();
  const results = useMemo(() => {
    const query = term.trim().toLowerCase();
    if (!query) return products.slice(0, 5);
    return products.filter((p) => `${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(query)).slice(0, 8);
  }, [products, term]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="mx-auto mt-5 w-[min(960px,calc(100%-24px))] bg-white p-5 text-black md:mt-14 md:p-8" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
            <div className="flex items-center gap-3 border-b border-black pb-3">
              <Search aria-hidden className="size-6" />
              <input autoFocus value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Buscar produtos, categorias ou marcas" className="min-w-0 flex-1 bg-transparent text-lg outline-none" />
              <button onClick={onClose} aria-label="Fechar busca" className="grid size-11 place-items-center"><X /></button>
            </div>
            <div className="mt-6 grid gap-2">
              {results.length === 0 && <p className="py-8 text-center text-zinc-500">Nenhum produto encontrado.</p>}
              {results.map((product) => (
                <Link key={product.id} href={`/produto/${product.slug}`} onClick={onClose} className="flex items-center justify-between gap-4 border-b border-zinc-200 py-4 hover:pl-2">
                  <span><strong className="block">{product.name}</strong><small className="text-zinc-500">{product.category}</small></span>
                  <span className="font-bold">{formatBRL(product.price)}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
