import Link from "next/link";
import { ArrowRight, Check, Wallet } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-700 text-white"><Wallet className="size-5" /></span>
          FinanceControl
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Entrar</Link>
          <Link href="/cadastro" className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800">Criar conta</Link>
        </nav>
      </header>
      <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground"><Check className="size-4 text-emerald-700" /> Mais clareza para o seu dia a dia</span>
          <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">Cuide do seu dinheiro com mais tranquilidade.</h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted-foreground">Um espaço simples para começar a organizar sua vida financeira e acompanhar seus objetivos.</p>
          <Link href="/cadastro" className="mt-8 inline-flex h-11 items-center rounded-lg bg-emerald-700 px-5 text-sm font-medium text-white hover:bg-emerald-800">Começar agora <ArrowRight className="ml-2 size-4" /></Link>
        </div>
        <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between border-b pb-5">
            <div><p className="text-sm text-muted-foreground">Seu próximo passo</p><p className="mt-1 font-medium">Organização financeira</p></div>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800"><Wallet className="size-5" /></span>
          </div>
          <ul className="space-y-5 pt-6 text-sm">
            <li className="flex items-center gap-3"><span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">1</span> Crie sua conta com segurança</li>
            <li className="flex items-center gap-3"><span className="flex size-7 items-center justify-center rounded-full bg-muted text-muted-foreground">2</span> Registre suas movimentações</li>
            <li className="flex items-center gap-3"><span className="flex size-7 items-center justify-center rounded-full bg-muted text-muted-foreground">3</span> Acompanhe seus hábitos</li>
          </ul>
        </div>
      </section>
      <footer className="border-t py-5 text-center text-sm text-muted-foreground">FinanceControl · Um passo de cada vez.</footer>
    </main>
  );
}
