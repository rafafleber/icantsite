"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/stores/cart";
import { formatBRL } from "@/lib/utils";

export function CartDrawer() {
  const { items, drawerOpen, closeDrawer, removeItem, setQuantity } = useCart();
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.button aria-label="Fechar carrinho" className="fixed inset-0 z-[125] bg-black/70" onClick={closeDrawer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="fixed right-0 top-0 z-[130] flex h-dvh w-[min(440px,100%)] flex-col bg-white text-black" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} aria-label="Carrinho">
            <div className="flex items-center justify-between border-b p-5">
              <div className="flex items-center gap-3"><ShoppingBag /><strong>CARRINHO ({items.length})</strong></div>
              <button aria-label="Fechar" onClick={closeDrawer} className="grid size-11 place-items-center"><X /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center"><div><ShoppingBag className="mx-auto size-10" /><p className="mt-4 font-bold">Seu carrinho está vazio.</p><Link onClick={closeDrawer} href="/shop" className="mt-5 inline-block underline">Ver produtos</Link></div></div>
              ) : items.map((item) => (
                <div key={`${item.productId}-${item.color}-${item.size}`} className="grid grid-cols-[82px_1fr] gap-4 border-b py-5">
                  <Image src={item.image} alt="" width={82} height={100} className="h-24 w-20 bg-zinc-100 object-cover" />
                  <div>
                    <div className="flex justify-between gap-3"><strong>{item.name}</strong><button aria-label={`Remover ${item.name}`} onClick={() => removeItem(item.productId, item.color, item.size)}><Trash2 className="size-4" /></button></div>
                    <p className="mt-1 text-xs text-zinc-500">{item.color} • {item.size}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex border"><button aria-label="Diminuir" className="grid size-9 place-items-center" onClick={() => setQuantity(item.productId, item.color, item.size, item.quantity - 1)}><Minus className="size-3" /></button><span className="grid min-w-8 place-items-center">{item.quantity}</span><button aria-label="Aumentar" className="grid size-9 place-items-center" onClick={() => setQuantity(item.productId, item.color, item.size, item.quantity + 1)}><Plus className="size-3" /></button></div>
                      <strong>{formatBRL(item.unitPrice * item.quantity)}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {items.length > 0 && <div className="border-t p-5"><div className="flex justify-between text-lg"><span>Total</span><strong>{formatBRL(total)}</strong></div><Link href="/carrinho" onClick={closeDrawer} className="mt-5 flex min-h-12 items-center justify-center bg-black px-5 font-black text-white">FINALIZAR</Link></div>}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
