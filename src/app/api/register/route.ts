import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/user";

type RegisterBody = {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  confirmation?: unknown;
};

export async function POST(request: Request) {
  let body: RegisterBody;

  try {
    body = (await request.json()) as RegisterBody;
  } catch {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  // valida e normaliza os dados antes de acessar o banco.
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const confirmation = typeof body.confirmation === "string" ? body.confirmation : "";

  if (name.length < 2 || name.length > 80) {
    return Response.json({ message: "Informe um nome entre 2 e 80 caracteres." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Informe um email válido." }, { status: 400 });
  }

  if (password.length < 8) {
    return Response.json({ message: "A senha deve ter pelo menos 8 caracteres." }, { status: 400 });
  }

  if (password !== confirmation) {
    return Response.json({ message: "As senhas não conferem." }, { status: 400 });
  }

  try {
    await connectToDatabase();

    // a checagem melhora a mensagem; o índice único também evita duplicatas simultâneas.
    if (await User.exists({ email })) {
      return Response.json({ message: "Este email já está cadastrado." }, { status: 409 });
    }

    // somente o hash é armazenado no MongoDB.
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword });

    return Response.json({ message: "Cadastro realizado com sucesso." }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
      return Response.json({ message: "Este email já está cadastrado." }, { status: 409 });
    }

    console.error("Erro ao cadastrar usuário:", error);
    return Response.json({ message: "Não foi possível concluir o cadastro." }, { status: 500 });
  }
}
