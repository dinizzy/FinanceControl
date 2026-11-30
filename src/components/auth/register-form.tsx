"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const password = String(formData.get("password") ?? "");
    const confirmation = String(formData.get("confirmation") ?? "");
    if (password !== confirmation) {
      setError("As senhas não conferem.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password,
          confirmation,
        }),
      });
      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        setError(data.message || "Não foi possível concluir o cadastro.");
        return;
      }

      setMessage("Conta criada. Você já pode entrar.");
      form.reset();
      window.setTimeout(() => router.push("/login"), 900);
    } catch {
      setError("Não foi possível conectar ao servidor. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form method="post" className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="name">Nome</label>
        <Input id="name" name="name" autoComplete="name" placeholder="Seu nome" minLength={2} maxLength={80} required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="email">Email</label>
        <Input id="email" name="email" type="email" autoComplete="email" placeholder="voce@email.com" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="password">Senha</label>
          <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} placeholder="Mínimo de 8 caracteres" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="confirmation">Confirmar senha</label>
          <Input id="confirmation" name="confirmation" type="password" autoComplete="new-password" minLength={8} placeholder="Repita sua senha" required />
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
      <Button type="submit" className="h-11 w-full" disabled={loading}>
        {loading ? "Criando conta..." : "Criar conta"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Já tem uma conta? <Link className="font-medium text-foreground underline-offset-4 hover:underline" href="/login">Entrar</Link>
      </p>
    </form>
  );
}
