"use client";

import { Loader2, MailCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

export function VerificationForm() {
  const { user } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const next = params.get("next") || "/conta";
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function token() {
    if (!user) throw new Error("Entre na conta antes de verificar o e-mail.");
    return user.getIdToken(true);
  }

  async function verify(event: React.FormEvent) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch("/api/auth/verify-code", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${await token()}` }, body: JSON.stringify({ code }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Código inválido.");
      await user?.reload();
      await user?.getIdToken(true);
      router.push(next);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Falha na verificação."); }
    finally { setLoading(false); }
  }

  async function resend() {
    setLoading(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/auth/send-code", { method: "POST", headers: { authorization: `Bearer ${await token()}` } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível reenviar.");
      setMessage("Novo código enviado.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Falha ao reenviar."); }
    finally { setLoading(false); }
  }

  return <div className="grid min-h-screen place-items-center bg-black px-5 text-white"><form onSubmit={verify} className="w-full max-w-lg border border-zinc-800 p-7 md:p-10"><MailCheck className="size-10"/><h1 className="mt-6 text-4xl font-black uppercase">Confirme seu e-mail</h1><p className="mt-4 text-zinc-400">Digite o código de seis números enviado para <strong className="text-white">{user?.email ?? "seu e-mail"}</strong>.</p><label className="admin-label mt-8">Código<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} className="admin-field text-center text-3xl tracking-[.45em]" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} required/></label>{error && <p className="mt-4 text-sm text-red-400">{error}</p>}{message && <p className="mt-4 text-sm text-emerald-400">{message}</p>}<button disabled={loading || code.length !== 6} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-white font-black text-black disabled:opacity-50">{loading && <Loader2 className="size-4 animate-spin"/>}VALIDAR CÓDIGO</button><button type="button" onClick={resend} disabled={loading} className="mt-4 w-full py-3 text-sm font-bold underline disabled:opacity-50">Reenviar código</button></form></div>;
}
