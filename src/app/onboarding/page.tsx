import Link from "next/link";
import { requireUser } from "@/auth";

export default async function OnboardingPage() {
  await requireUser();

  return (
    <main className="min-h-screen p-8 bg-slate-100">
      <section className="mx-auto max-w-4xl space-y-4 rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Onboarding de Usuário</h1>
        <p className="text-slate-600">
          Perguntas iniciais para personalizar recomendações de carros.
        </p>
        <ul className="list-disc pl-5 text-slate-700">
          <li>Preferência de uso (urbano, off-road, família)</li>
          <li>Orçamento</li>
          <li>Tamanho do carro</li>
          <li>Tipo de energia (combustão, elétrico, híbrido)</li>
        </ul>
        <div className="pt-4">
          <Link href="/dashboard" className="text-blue-600 hover:underline">
            Voltar ao dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
