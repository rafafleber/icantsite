"use client";

import { Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { formatBRL } from "@/lib/utils";
import { useCart } from "@/stores/cart";

export function CartPageClient() {
  const { items, removeItem, setQuantity } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  async function checkout() {
    if (!user) { window.location.href = "/login?next=/carrinho"; return; }
    setLoading(true); setError("");
    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/payments/mercadopago", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ items: items.map((item) => ({ id: item.productId, title: `${item.name} — ${item.color}/${item.size}`, quantity: item.quantity, unit_price: item.unitPrice, currency_id: "BRL" })), back_urls: { success: `${window.location.origin}/conta`, pending: `${window.location.origin}/conta`, failure: `${window.location.origin}/carrinho` }, auto_return: "approved" }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Falha ao iniciar pagamento.");
      window.location.href = data.initPoint;
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Falha no checkout."); }
    finally { setLoading(false); }
  }

  return <StorefrontShell><section className="min-h-screen px-5 py-14 md:px-10 md:py-20"><div className="mx-auto max-w-6xl"><h1 className="text-5xl font-black uppercase md:text-7xl">Carrinho</h1>{items.length === 0 ? <div className="mt-12 border border-zinc-800 p-10 text-center"><p className="text-zinc-400">Seu carrinho está vazio.</p><Link href="/shop" className="mt-6 inline-block bg-white px-5 py-3 font-black text-black">VER PRODUTOS</Link></div> : <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]"><div>{items.map((item) => <div key={`${item.productId}-${item.color}-${item.size}`} className="grid grid-cols-[100px_1fr] gap-4 border-b border-zinc-800 py-5"><Image src={item.image} alt="" width={100} height={125} className="h-32 w-24 bg-zinc-900 object-cover"/><div><div className="flex items-start justify-between gap-3"><div><strong className="uppercase">{item.name}</strong><p className="mt-2 text-xs text-zinc-500">{item.color} • {item.size}</p></div><button aria-label="Remover" onClick={() => removeItem(item.productId,item.color,item.size)}><Trash2 className="size-4"/></button></div><div className="mt-6 flex items-center justify-between"><label className="text-xs uppercase">Qtd. <input type="number" min={1} max={10} value={item.quantity} onChange={(e) => setQuantity(item.productId,item.color,item.size,Number(e.target.value))} className="ml-2 w-16 bg-black p-2 outline outline-1 outline-zinc-700"/></label><strong>{formatBRL(item.unitPrice*item.quantity)}</strong></div></div></div>)}</div><aside className="border border-zinc-800 p-6 lg:sticky lg:top-40 lg:self-start"><h2 className="text-xl font-black uppercase">Resumo</h2><div className="mt-6 flex justify-between"><span>Subtotal</span><strong>{formatBRL(total)}</strong></div><p className="mt-4 text-xs leading-5 text-zinc-500">Frete e possíveis descontos são confirmados no checkout.</p>{error && <p className="mt-4 text-sm text-red-400">{error}</p>}<button onClick={checkout} disabled={loading} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-white font-black text-black disabled:opacity-50">{loading&&<Loader2 className="size-4 animate-spin"/>}FINALIZAR COMPRA</button><p className="mt-3 text-[11px] leading-4 text-zinc-600">O botão usa Mercado Pago quando a credencial está configurada. Sem credencial, o site informa a configuração pendente em vez de simular pagamento.</p></aside></div>}</div></section></StorefrontShell>;
}
