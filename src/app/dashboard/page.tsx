import Link from "next/link";
import { requireUser } from "@/auth";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="min-h-screen p-8 bg-slate-100">
      <section className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">
          Área autenticada para {user.name ?? user.email}.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/onboarding" className="rounded-lg border p-4 hover:bg-white">
            Onboarding
          </Link>
          <Link href="/recommendations" className="rounded-lg border p-4 hover:bg-white">
            Recomendações
          </Link>
          <Link href="/premium" className="rounded-lg border p-4 hover:bg-white">
            Premium
          </Link>
        </div>
      </section>
    </main>
  );
}
