import Link from "next/link";
import { requireUser } from "@/auth";

export default async function PremiumPage() {
  await requireUser();

  return (
    <main className="min-h-screen p-8 bg-slate-100">
      <section className="mx-auto max-w-4xl rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Plano Premium</h1>
        <p className="text-slate-600">
          Acesso estendido: recomendações avançadas e comparativo detalhado.
        </p>
        <ul className="mt-4 list-disc pl-5 text-slate-700">
          <li>Até 20 recomendações</li>
          <li>Análise de custo total de propriedade</li>
          <li>Comparação múltipla de modelos</li>
          <li>Suporte prioritário</li>
        </ul>
        <div className="mt-6">
          <Link href="/dashboard" className="text-blue-600 hover:underline">
            Voltar ao dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
