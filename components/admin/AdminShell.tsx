"use client";

import { BarChart3, Boxes, FileInput, LayoutDashboard, LogOut, Menu, PackageCheck, Paintbrush, Settings, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AdminGate } from "@/components/auth/AdminGate";
import { useAuth } from "@/components/auth/AuthProvider";

const items = [
  ["/admin", "Dashboard", LayoutDashboard],
  ["/admin/editor", "Editor visual", Paintbrush],
  ["/admin/produtos", "Produtos", Boxes],
  ["/admin/encomendas", "Pedidos e encomendas", PackageCheck],
  ["/admin/importar", "Importar Red DROP", FileInput],
  ["/admin/configuracoes", "Configurações", Settings]
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { signOut } = useAuth();
  return <AdminGate><div className="min-h-screen bg-[#070707] text-white"><header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-zinc-900 bg-black px-4 lg:hidden"><strong>ICANT STUDIO</strong><button className="grid size-11 place-items-center" onClick={() => setOpen(!open)}>{open?<X/>:<Menu/>}</button></header><aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-zinc-900 bg-black p-5 transition lg:translate-x-0 ${open?"translate-x-0":"-translate-x-full"}`}><div className="flex items-center justify-between"><div><strong className="text-xl">ICANT STUDIO</strong><p className="mt-1 text-[10px] uppercase tracking-[.18em] text-zinc-600">Controle total do projeto</p></div><button className="lg:hidden" onClick={()=>setOpen(false)}><X/></button></div><nav className="mt-10 grid gap-1">{items.map(([href,label,Icon])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={`flex min-h-11 items-center gap-3 px-3 text-sm font-bold ${path===href?"bg-white text-black":"text-zinc-400 hover:bg-zinc-900 hover:text-white"}`}><Icon className="size-4"/>{label}</Link>)}</nav><div className="mt-10 border-t border-zinc-900 pt-5"><Link href="/" className="flex min-h-11 items-center gap-3 px-3 text-sm text-zinc-400 hover:text-white"><BarChart3 className="size-4"/>Ver loja</Link><button onClick={signOut} className="flex min-h-11 w-full items-center gap-3 px-3 text-sm text-zinc-400 hover:text-white"><LogOut className="size-4"/>Sair</button></div></aside><main className="min-h-screen lg:pl-72"><div className="mx-auto max-w-[1700px] p-4 md:p-7 lg:p-10">{children}</div></main></div></AdminGate>;
}
