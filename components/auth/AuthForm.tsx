"use client";

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { auth, db, firebaseConfigured } from "@/lib/firebase/client";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/conta";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!auth || !db) return setError("Firebase ainda não foi configurado. Preencha o arquivo .env.local.");
    setLoading(true); setError("");
    try {
      if (mode === "register") {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, { displayName: name });
        await setDoc(doc(db, "users", result.user.uid), { name, email, emailVerified: false, createdAt: serverTimestamp() }, { merge: true });
        const token = await result.user.getIdToken();
        const response = await fetch("/api/auth/send-code", { method: "POST", headers: { authorization: `Bearer ${token}` } });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Não foi possível enviar o código.");
        router.push(`/verificar-email?next=${encodeURIComponent(next)}`);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        router.push(next);
      }
    } catch (cause: any) {
      const map: Record<string, string> = {
        "auth/invalid-credential": "E-mail ou senha incorretos.",
        "auth/email-already-in-use": "Este e-mail já está cadastrado.",
        "auth/weak-password": "Use uma senha com pelo menos 6 caracteres.",
        "auth/invalid-email": "Digite um e-mail válido."
      };
      setError(map[cause?.code] ?? cause?.message ?? "Falha no cadastro.");
    } finally { setLoading(false); }
  }

  return <div className="grid min-h-screen bg-black text-white lg:grid-cols-2">
    <div className="hidden bg-[radial-gradient(circle_at_40%_30%,#333,transparent_55%),linear-gradient(135deg,#111,#050505)] p-10 lg:flex lg:flex-col lg:justify-between"><strong className="text-3xl">ICANT</strong><div><p className="text-xs uppercase tracking-[.25em] text-zinc-500">Conta da comunidade</p><h2 className="mt-5 text-7xl font-black uppercase leading-[.85]">CANT?<br/>MAKE IT CAN.</h2></div><p className="text-xs uppercase tracking-[.18em] text-zinc-600">Drops, encomendas e cupons exclusivos.</p></div>
    <div className="grid place-items-center px-5 py-16"><form onSubmit={submit} className="w-full max-w-md"><Link href="/" className="text-sm font-black">← VOLTAR À LOJA</Link><h1 className="mt-12 text-4xl font-black uppercase">{mode === "register" ? "Criar cadastro" : "Entrar"}</h1><p className="mt-3 text-zinc-400">{mode === "register" ? "Você receberá um código de seis dígitos no e-mail." : "Acesse pedidos, cupons e encomendas."}</p>
      {!firebaseConfigured && <div className="mt-6 border border-amber-500/50 bg-amber-500/10 p-4 text-sm text-amber-200">Modo demonstração: configure o Firebase para ativar cadastro e login.</div>}
      {mode === "register" && <label className="admin-label mt-8">Nome<input className="admin-field" value={name} onChange={(e) => setName(e.target.value)} required minLength={2}/></label>}
      <label className={`admin-label ${mode === "register" ? "mt-4" : "mt-8"}`}>E-mail<input className="admin-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email"/></label>
      <label className="admin-label mt-4">Senha<input className="admin-field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete={mode === "register" ? "new-password" : "current-password"}/></label>
      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
      <button disabled={loading} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-white font-black text-black disabled:opacity-50">{loading && <Loader2 className="size-4 animate-spin"/>}{mode === "register" ? "CADASTRAR" : "ENTRAR"}</button>
      <p className="mt-6 text-sm text-zinc-500">{mode === "register" ? <>Já tem conta? <Link className="text-white underline" href={`/login?next=${encodeURIComponent(next)}`}>Entrar</Link></> : <>Ainda não tem conta? <Link className="text-white underline" href={`/cadastro?next=${encodeURIComponent(next)}`}>Cadastrar</Link></>}</p>
    </form></div>
  </div>;
}
