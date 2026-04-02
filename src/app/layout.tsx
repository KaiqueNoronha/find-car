import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getServerAuthSession } from "@/auth";
import { AuthStatus } from "@/components/auth/auth-status";
import { AuthSessionProvider } from "@/components/providers/auth-session-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Find Car - MVP SaaS",
  description: "Plataforma de recomendação de carros com onboarding e plano premium",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerAuthSession();

  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex min-h-screen flex-col">
        <AuthSessionProvider session={session}>
          <header className="border-b bg-white px-6 py-3 shadow-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <h1 className="text-lg font-semibold text-slate-900">Find Car MVP</h1>
              <nav className="flex items-center gap-4 text-sm text-slate-600">
                <a href="/dashboard" className="hover:text-slate-900">
                  Dashboard
                </a>
                <AuthStatus />
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
