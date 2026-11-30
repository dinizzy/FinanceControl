import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { parseAccountInput } from "@/lib/account-validation";
import { Account } from "@/models/account";

export async function GET() {
  const user = await getCurrentUser();
  if (!user?.id || !Types.ObjectId.isValid(user.id)) {
    return Response.json({ message: "Faça login para acessar suas contas." }, { status: 401 });
  }

  await connectToDatabase();
  const accounts = await Account.find({ userId: user.id }).sort({ dueDate: 1, createdAt: -1 }).lean();
  return Response.json(accounts.map((account) => ({
    id: account._id.toString(),
    name: account.name,
    dueDate: account.dueDate.toISOString().slice(0, 10),
    amount: account.amount,
    description: account.description ?? "",
    reminderDays: account.reminderDays,
    paid: account.paid,
    paidAt: account.paidAt?.toISOString() ?? null,
  })), { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user?.id || !Types.ObjectId.isValid(user.id)) {
    return Response.json({ message: "Faça login para cadastrar uma conta." }, { status: 401 });
  }

  let body: unknown;
  try { body = await request.json(); } catch {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }
  const input = parseAccountInput(body);
  if (!input) return Response.json({ message: "Confira os campos da conta." }, { status: 400 });

  await connectToDatabase();
  const account = await Account.create({
    ...input,
    dueDate: new Date(`${input.dueDate}T12:00:00.000Z`),
    userId: user.id,
  });
  revalidatePath("/dashboard");
  return Response.json({
    id: account._id.toString(), name: account.name,
    dueDate: account.dueDate.toISOString().slice(0, 10), amount: account.amount,
    description: account.description ?? "", reminderDays: account.reminderDays,
    paid: account.paid, paidAt: null,
  }, { status: 201 });
}
