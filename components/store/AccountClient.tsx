"use client";

import { collection, onSnapshot, query, where } from "firebase/firestore";
import { LogOut, PackageCheck, TicketPercent, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { db } from "@/lib/firebase/client";

interface OrderRow { id: string; productName?: string; status?: string; createdAt?: { toDate?: () => Date }; couponCode?: string; type?: string; }
interface CouponRow { id: string; code?: string; value?: number; active?: boolean; expiresAt?: { toDate?: () => Date }; }

export function AccountClient() {
  const { user, loading, signOut } = useAuth();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [coupons, setCoupons] = useState<CouponRow[]>([]);

  useEffect(() => {
    if (!db || !user) return;
    const stopOrders = onSnapshot(query(collection(db, "orders"), where("userId", "==", user.uid)), (snapshot) => setOrders(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))));
    const stopCoupons = onSnapshot(query(collection(db, "coupons"), where("userId", "==", user.uid)), (snapshot) => setCoupons(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))));
    return () => { stopOrders(); stopCoupons(); };
  }, [user]);

  if (loading) return <StorefrontShell><div className="grid min-h-[70vh] place-items-center">Carregando conta…</div></StorefrontShell>;
  if (!user) return <StorefrontShell><div className="grid min-h-[70vh] place-items-center px-5"><div className="max-w-lg text-center"><UserRound className="mx-auto size-10"/><h1 className="mt-5 text-4xl font-black uppercase">Sua conta</h1><p className="mt-4 text-zinc-400">Entre para acompanhar pedidos, encomendas e cupons.</p><div className="mt-7 flex justify-center gap-3"><Link className="bg-white px-5 py-3 font-black text-black" href="/login?next=/conta">ENTRAR</Link><Link className="border border-white px-5 py-3 font-black" href="/cadastro?next=/conta">CADASTRAR</Link></div></div></div></StorefrontShell>;

  return <StorefrontShell><section className="min-h-screen px-5 py-14 md:px-10 md:py-20"><div className="mx-auto max-w-6xl"><div className="flex flex-col gap-7 border-b border-zinc-800 pb-10 md:flex-row md:items-end md:justify-between"><div><p className="text-xs uppercase tracking-[.2em] text-zinc-500">Área do cliente</p><h1 className="mt-3 text-5xl font-black uppercase">Olá, {user.displayName || "cliente"}</h1><p className="mt-3 text-zinc-400">{user.email} • {user.emailVerified ? "e-mail verificado" : "e-mail pendente"}</p></div><button onClick={signOut} className="flex min-h-11 items-center gap-2 border border-zinc-700 px-4 font-bold"><LogOut className="size-4"/>SAIR</button></div>
    {!user.emailVerified && <div className="mt-8 border border-amber-500/40 bg-amber-500/10 p-5"><strong>Confirme seu e-mail para usar encomendas e cupons.</strong><Link href="/verificar-email" className="ml-3 underline">Verificar agora</Link></div>}
    <div className="mt-12 grid gap-8 lg:grid-cols-2"><section id="encomendas" className="admin-panel"><div className="flex items-center gap-3"><PackageCheck/><h2 className="text-xl font-black uppercase">Pedidos e encomendas</h2></div><div className="mt-6 grid gap-3">{orders.length === 0 ? <p className="text-zinc-500">Nenhum registro encontrado.</p> : orders.map((order) => <div key={order.id} className="border border-zinc-800 p-4"><div className="flex justify-between gap-4"><strong>{order.productName || `Pedido ${order.id.slice(0,8)}`}</strong><span className="text-xs uppercase text-zinc-400">{order.status}</span></div><p className="mt-2 text-xs text-zinc-500">Código: {order.id}</p></div>)}</div></section>
    <section className="admin-panel"><div className="flex items-center gap-3"><TicketPercent/><h2 className="text-xl font-black uppercase">Meus cupons</h2></div><div className="mt-6 grid gap-3">{coupons.length === 0 ? <p className="text-zinc-500">Você ainda não possui cupons.</p> : coupons.map((coupon) => <div key={coupon.id} className="border border-zinc-800 p-4"><strong className="text-xl">{coupon.code || coupon.id}</strong><p className="mt-2 text-sm text-zinc-400">{coupon.value}% de desconto • {coupon.active ? "ativo" : "inativo"}</p></div>)}</div></section></div>
  </div></section></StorefrontShell>;
}
