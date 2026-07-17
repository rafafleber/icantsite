"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Falha na inscrição.");
      setEmail("");
      setMessage("Cadastro concluído.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Falha na inscrição.");
    } finally {
      setLoading(false);
    }
  }

  return <div><form className="flex border-b border-current" onSubmit={submit}><label htmlFor="newsletter" className="sr-only">Seu e-mail</label><input id="newsletter" type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="SEU E-MAIL" className="min-h-14 min-w-0 flex-1 bg-transparent outline-none"/><button disabled={loading} className="flex items-center gap-2 px-4 font-black uppercase disabled:opacity-50">{loading&&<Loader2 className="size-4 animate-spin"/>}Inscrever</button></form>{message&&<p className="mt-3 text-xs uppercase tracking-[.1em] opacity-70">{message}</p>}</div>;
}
