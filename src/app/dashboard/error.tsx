"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <section className="mx-auto my-auto w-full max-w-lg px-5 py-16 text-center">
      <h1 className="text-2xl font-semibold">Não foi possível carregar suas contas</h1>
      <p className="mt-3 text-sm text-muted-foreground">Tente novamente. Se o problema continuar, confira a conexão com o banco.</p>
      <Button className="mt-6 bg-emerald-700 text-white hover:bg-emerald-800" onClick={reset}>Tentar novamente</Button>
    </section>
  );
}
