import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { Wallet } from "lucide-react";
import { auth } from "../../../auth";
import { LogoutButton } from "@/components/auth/logout-button";

async function DashboardFrame({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-muted/30">
      <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-700 text-white"><Wallet className="size-5" /></span>
            FinanceControl
          </div>
          <LogoutButton />
        </div>
      </header>
      {children}
    </main>
  );
}

function DashboardShell() {
  return <div className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6"><div className="h-10 w-48 animate-pulse rounded bg-muted" /><div className="h-32 animate-pulse rounded-2xl bg-muted" /><div className="h-72 animate-pulse rounded-2xl bg-muted" /></div>;
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<DashboardShell />}><DashboardFrame>{children}</DashboardFrame></Suspense>;
}
