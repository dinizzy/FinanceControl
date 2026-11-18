import { auth } from "../../auth";

// use esta função no início de rotas de backend que exigem login; retorna null sem sessão.
export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}
