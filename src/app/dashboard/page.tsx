import { redirect } from "next/navigation";
import { Wallet } from "lucide-react";
import { auth } from "../../../auth";
import { LogoutButton } from "@/components/auth/logout-button";

// a sessão só pode ser verificada durante uma requisição real.
export const instant = false;

export default async function DashboardPage() {
  // esta verificação acontece no servidor antes de montar o conteúdo privado.
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="flex flex-1 flex-col">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-700 text-white"><Wallet className="size-5" /></span>
            FinanceControl
          </div>
          <LogoutButton />
        </div>
      </header>
      <section className="mx-auto w-full max-w-5xl px-5 py-12">
        <p className="text-sm font-medium text-emerald-700">Área protegida</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Olá, {session.user.name}</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Seu espaço financeiro está pronto. Os recursos de receitas, despesas e relatórios serão desenvolvidos na próxima etapa.
        </p>
        <div className="mt-8 rounded-2xl border border-dashed bg-card p-8 text-center sm:p-12">
          <Wallet className="mx-auto size-8 text-emerald-700" />
          <h2 className="mt-4 text-lg font-medium">Sua organização começa aqui</h2>
          <p className="mt-2 text-sm text-muted-foreground">Em breve, você poderá acompanhar suas movimentações nesta página.</p>
        </div>
      </section>
    </main>
  );
}
