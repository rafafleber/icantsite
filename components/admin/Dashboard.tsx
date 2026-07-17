"use client";

import { collection, onSnapshot } from "firebase/firestore";
import { Boxes, PackageCheck, TicketPercent, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase/client";

export function Dashboard() {
  const [counts,setCounts]=useState({products:0,orders:0,coupons:0,users:0});
  useEffect(()=>{ if(!db)return; const stops=[onSnapshot(collection(db,"products"),s=>setCounts(v=>({...v,products:s.size}))),onSnapshot(collection(db,"orders"),s=>setCounts(v=>({...v,orders:s.size}))),onSnapshot(collection(db,"coupons"),s=>setCounts(v=>({...v,coupons:s.size}))),onSnapshot(collection(db,"users"),s=>setCounts(v=>({...v,users:s.size})))]; return()=>stops.forEach(stop=>stop());},[]);
  const cards=[["Produtos",counts.products,Boxes],["Pedidos",counts.orders,PackageCheck],["Cupons",counts.coupons,TicketPercent],["Clientes",counts.users,UsersRound]] as const;
  return <><div><p className="text-xs uppercase tracking-[.2em] text-zinc-500">Visão geral</p><h1 className="mt-3 text-4xl font-black uppercase md:text-6xl">Dashboard</h1><p className="mt-4 max-w-2xl text-zinc-400">A loja usa dados de demonstração enquanto o Firebase não está configurado. Depois da conexão, os números abaixo atualizam em tempo real.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value,Icon])=><div key={label} className="admin-panel"><Icon className="size-5 text-zinc-500"/><strong className="mt-8 block text-4xl">{value}</strong><span className="mt-2 block text-xs uppercase tracking-[.16em] text-zinc-500">{label}</span></div>)}</div><div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]"><section className="admin-panel min-h-80"><h2 className="text-lg font-black uppercase">Próximas ações</h2><div className="mt-6 grid gap-3 text-sm text-zinc-400"><p>1. Configure Firebase e Gmail SMTP.</p><p>2. Execute o script de permissão administrativa.</p><p>3. Substitua logo, banners e textos pelo editor.</p><p>4. Cadastre produtos e defina quais aceitam encomenda.</p><p>5. Configure Mercado Pago antes de liberar o checkout.</p></div></section><section className="admin-panel"><h2 className="text-lg font-black uppercase">Segurança ativa</h2><ul className="mt-6 grid gap-3 text-sm text-zinc-400"><li>• Custom claim para administrador.</li><li>• Regras do Firestore e Storage.</li><li>• API com verificação de token.</li><li>• Importador com proteção contra SSRF.</li><li>• Código de e-mail com hash, expiração e limite de tentativas.</li></ul></section></div></>;
}
