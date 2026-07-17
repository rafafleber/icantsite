"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";

export function AdminGate({ children }: { children: React.ReactNode }) {
  const { loading, user, isAdmin } = useAuth();

  if (loading) {
    return <div className="grid min-h-screen place-items-center bg-black text-white">Verificando acesso…</div>;
  }

  if (!user) {
    return (
      <div className="grid min-h-screen place-items-center bg-black px-6 text-white">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-black">Acesso administrativo</h1>
          <p className="mt-4 text-zinc-400">Entre com a conta que recebeu a permissão de administrador.</p>
          <Link className="mt-7 inline-flex border border-white px-5 py-3 font-bold" href="/login?next=/admin">
            ENTRAR
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-black px-6 text-white">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-black">Conta sem permissão</h1>
          <p className="mt-4 text-zinc-400">
            Execute o script <code className="text-white">npm run set-admin</code> com o e-mail desta conta e faça login novamente.
          </p>
        </div>
      </div>
    );
  }

  return children;
}
