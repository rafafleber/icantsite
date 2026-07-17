"use client";

import { Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export function ContactClient() {
  const { config } = useSiteConfig();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const whatsapp = config.contacts.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(`Olá, meu nome é ${name || "cliente"}. ${message}`);

  return <StorefrontShell><section className="min-h-[75vh] px-5 py-16 md:px-10 md:py-24"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2"><div><p className="text-xs uppercase tracking-[.2em] text-zinc-500">Atendimento</p><h1 className="mt-4 text-5xl font-black uppercase md:text-8xl">FALE COM<br/>A ICANT</h1><p className="mt-7 max-w-xl leading-7 text-zinc-400">{config.contacts.supportText}</p><div className="mt-8 grid gap-3"><a href={`mailto:${config.contacts.email}`} className="flex min-h-14 items-center gap-3 border border-zinc-800 px-4 hover:border-white"><Mail className="size-5"/>{config.contacts.email}</a><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="flex min-h-14 items-center gap-3 border border-zinc-800 px-4 hover:border-white"><MessageCircle className="size-5"/>Abrir WhatsApp</a></div></div><form onSubmit={(event)=>{event.preventDefault();window.open(`https://wa.me/${whatsapp}?text=${text}`,"_blank","noopener,noreferrer");}} className="border border-zinc-800 p-6 md:p-8"><h2 className="text-2xl font-black uppercase">Enviar mensagem</h2><label className="admin-label mt-6">Seu nome<input className="admin-field" value={name} onChange={(e)=>setName(e.target.value)} required/></label><label className="admin-label mt-4">Mensagem<textarea className="admin-field min-h-40" value={message} onChange={(e)=>setMessage(e.target.value)} required/></label><button className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-white font-black text-black"><Send className="size-4"/>ENVIAR PELO WHATSAPP</button></form></div></section></StorefrontShell>;
}
