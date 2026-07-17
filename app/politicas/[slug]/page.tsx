"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export default function Page(){
  const { slug } = useParams<{slug:string}>();
  const { config } = useSiteConfig();
  const policy = config.policies.find((item)=>item.slug===slug);
  if(!policy) return <StorefrontShell><div className="grid min-h-[70vh] place-items-center px-5 text-center"><div><h1 className="text-4xl font-black uppercase">Política não encontrada</h1><Link href="/" className="mt-6 inline-block bg-white px-5 py-3 font-black text-black">VOLTAR AO INÍCIO</Link></div></div></StorefrontShell>;
  return <StorefrontShell><article className="mx-auto min-h-[70vh] max-w-4xl px-5 py-16 md:py-24"><p className="text-xs uppercase tracking-[.2em] text-zinc-500">Institucional</p><h1 className="mt-5 text-4xl font-black uppercase md:text-7xl">{policy.title}</h1><div className="mt-10 whitespace-pre-wrap leading-8 text-zinc-300">{policy.content}</div></article></StorefrontShell>;
}
