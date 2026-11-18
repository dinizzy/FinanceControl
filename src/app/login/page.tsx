import Link from "next/link";
import { Wallet } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border bg-card p-7 shadow-sm sm:p-9">
        <Link href="/" className="mb-8 flex items-center gap-2 font-semibold">
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-700 text-white"><Wallet className="size-5" /></span>
          FinanceControl
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">Bem-vindo de volta</h1>
        <p className="mt-2 mb-7 text-sm text-muted-foreground">Entre para continuar organizando suas finanças.</p>
        <LoginForm />
      </section>
    </main>
  );
}
