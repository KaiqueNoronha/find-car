import Link from "next/link";
import { requireUser } from "@/auth";

export default async function RecommendationsPage() {
  await requireUser();

  return (
    <main className="min-h-screen p-8 bg-slate-100">
      <section className="mx-auto max-w-5xl rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Recomendações</h1>
        <p className="text-slate-600">Estas recomendações virão de um PDF de treino e regras de negócio.</p>
        <div className="mt-6 space-y-3 text-slate-700">
          <div className="rounded border p-3">Cartão 1 (padrão plano grátis)</div>
          <div className="rounded border p-3">Cartão 2 (padrão plano grátis)</div>
          <div className="rounded border p-3">Cartão 3 (padrão plano grátis)</div>
        </div>
        <div className="mt-6">
          <Link href="/premium" className="text-blue-600 hover:underline">
            Ver comparativo premium
          </Link>
        </div>
      </section>
    </main>
  );
}
