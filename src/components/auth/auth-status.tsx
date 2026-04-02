"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-sm text-slate-500">Carregando sessão...</span>;
  }

  if (!session?.user) {
    return (
      <div className="space-x-4 text-sm text-slate-600">
        <Link href="/auth/login" className="hover:text-slate-900">
          Login
        </Link>
        <Link href="/auth/register" className="hover:text-slate-900">
          Cadastro
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm text-slate-600">
      <span>{session.user.name ?? session.user.email}</span>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/auth/login" })}
        className="rounded border border-slate-300 px-3 py-1 hover:bg-slate-100"
      >
        Sair
      </button>
    </div>
  );
}
