"use client";

import { CheckCircle2, Loader2, LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useProducts } from "@/hooks/useProducts";
import { formatBRL } from "@/lib/utils";

export function PreorderClient() {
  const { user } = useAuth();
  const params = useSearchParams();
  const { products } = useProducts({ preorderOnly: true });
  const initial = params.get("produto") ?? products[0]?.id ?? "";
  const [productId, setProductId] = useState(initial);
  const selected = useMemo(() => products.find((p) => p.id === productId) ?? products[0], [productId, products]);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ orderId: string; couponCode?: string } | null>(null);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!user || !selected) return;
    setLoading(true); setError("");
    try {
      const token = await user.getIdToken(true);
      const response = await fetch("/api/orders/preorder", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ productId: selected.id, productName: selected.name, color: color || selected.colors[0] || "Padrão", size: size || selected.sizes[0] || "Único", quantity: 1, notes }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível registrar a encomenda.");
      setResult(data);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Falha inesperada."); }
    finally { setLoading(false); }
  }

  return <StorefrontShell><section className="min-h-screen px-5 py-14 md:px-10 md:py-20"><div className="mx-auto max-w-[1400px]"><p className="text-xs uppercase tracking-[.22em] text-zinc-500">Solicitação real pelo painel</p><h1 className="mt-4 text-5xl font-black uppercase leading-[.9] md:text-8xl">FAÇA A SUA<br/>ENCOMENDA</h1><p className="mt-7 max-w-3xl leading-7 text-zinc-400">Escolha um item disponível para encomenda. É necessário cadastro e confirmação do código enviado por e-mail. Depois do registro, o pedido aparece no painel administrativo para orçamento e acompanhamento.</p>
    {!user ? <div className="mt-12 border border-zinc-800 p-7"><LockKeyhole className="size-8"/><h2 className="mt-4 text-2xl font-black uppercase">Entre ou crie sua conta</h2><p className="mt-3 text-zinc-400">A verificação de e-mail protege a encomenda e permite liberar benefícios configurados pela loja.</p><div className="mt-6 flex gap-3"><Link href="/cadastro?next=/encomendas" className="bg-white px-5 py-3 font-black text-black">CADASTRAR</Link><Link href="/login?next=/encomendas" className="border border-white px-5 py-3 font-black">ENTRAR</Link></div></div> : !user.emailVerified ? <div className="mt-12 border border-amber-500/50 bg-amber-500/10 p-7"><h2 className="text-2xl font-black uppercase">Confirme o código do e-mail</h2><p className="mt-3 text-amber-100/75">Sua conta ainda não está verificada. Digite o código de seis números enviado para {user.email}.</p><Link href="/verificar-email?next=/encomendas" className="mt-6 inline-block bg-white px-5 py-3 font-black text-black">VERIFICAR AGORA</Link></div> : result ? <div className="mt-12 max-w-2xl border border-emerald-500/50 bg-emerald-500/10 p-7"><CheckCircle2 className="size-10 text-emerald-400"/><h2 className="mt-4 text-3xl font-black uppercase">Encomenda registrada</h2><p className="mt-3 text-emerald-100/75">Código do pedido: {result.orderId}. Você receberá atualizações na área da conta.</p>{result.couponCode && <div className="mt-5 border border-emerald-500/40 p-4"><span className="text-xs uppercase tracking-[.14em]">Cupom exclusivo liberado</span><strong className="mt-2 block text-2xl">{result.couponCode}</strong><p className="mt-2 text-xs opacity-70">O uso e a validade seguem as regras definidas no painel.</p></div>}<Link href="/conta#encomendas" className="mt-6 inline-block bg-white px-5 py-3 font-black text-black">ACOMPANHAR</Link></div> : <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1fr_.8fr]"><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{products.map((product) => <button type="button" key={product.id} onClick={() => { setProductId(product.id); setColor(product.colors[0] ?? ""); setSize(product.sizes[0] ?? ""); }} className={`text-left ${selected?.id === product.id ? "outline outline-2 outline-white" : "outline outline-1 outline-zinc-800"}`}><div className="relative aspect-[4/5] bg-zinc-900"><Image src={product.images[0]} alt={product.name} fill className="object-cover"/></div><div className="p-3"><strong className="block text-sm uppercase">{product.name}</strong><span className="mt-2 block text-sm text-zinc-400">A partir de {formatBRL(product.price)}</span></div></button>)}</div><div className="border border-zinc-800 p-6 lg:sticky lg:top-40 lg:self-start"><h2 className="text-2xl font-black uppercase">Detalhes da solicitação</h2><label className="admin-label mt-6">Produto<select className="admin-field" value={selected?.id ?? ""} onChange={(e) => setProductId(e.target.value)}>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label className="admin-label mt-4">Cor<select className="admin-field" value={color || selected?.colors[0]} onChange={(e) => setColor(e.target.value)}>{selected?.colors.map((item) => <option key={item}>{item}</option>)}</select></label><label className="admin-label mt-4">Tamanho<select className="admin-field" value={size || selected?.sizes[0]} onChange={(e) => setSize(e.target.value)}>{selected?.sizes.map((item) => <option key={item}>{item}</option>)}</select></label><label className="admin-label mt-4">Observações<textarea className="admin-field min-h-28" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="EX: cor alternativa, numeração, prazo ou dúvida"/></label>{error && <p className="mt-4 text-sm text-red-400">{error}</p>}<button disabled={loading || !selected} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-white px-5 font-black text-black disabled:opacity-50">{loading && <Loader2 className="size-4 animate-spin"/>}CONFIRMAR ENCOMENDA</button><p className="mt-4 text-xs leading-5 text-zinc-500">A solicitação não garante disponibilidade até a loja confirmar fornecedor, valor final e prazo.</p></div></form>}
  </div></section></StorefrontShell>;
}
