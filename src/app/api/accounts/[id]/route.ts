import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { parseAccountInput } from "@/lib/account-validation";
import { Account } from "@/models/account";

type RouteContext = { params: Promise<{ id: string }> };

async function getOwner(id: string) {
  const user = await getCurrentUser();
  if (!user?.id || !Types.ObjectId.isValid(user.id)) return null;
  if (!Types.ObjectId.isValid(id)) return null;
  await connectToDatabase();
  return { userId: user.id, accountId: id };
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const owner = await getOwner(id);
  if (!owner) return Response.json({ message: "Sessão inválida ou conta não encontrada." }, { status: 401 });

  let body: unknown;
  try { body = await request.json(); } catch {
    return Response.json({ message: "Dados inválidos." }, { status: 400 });
  }

  await connectToDatabase();
  if (body && typeof body === "object" && "paid" in body) {
    const paid = (body as { paid?: unknown }).paid;
    if (typeof paid !== "boolean") return Response.json({ message: "Estado de pagamento inválido." }, { status: 400 });
    const account = await Account.findOneAndUpdate(
      { _id: owner.accountId, userId: owner.userId },
      { $set: { paid, paidAt: paid ? new Date() : null } },
      { new: true },
    ).lean();
    if (!account) return Response.json({ message: "Conta não encontrada." }, { status: 404 });
    revalidatePath("/dashboard");
    return Response.json({ id, paid: account.paid, paidAt: account.paidAt?.toISOString() ?? null });
  }

  const input = parseAccountInput(body);
  if (!input) return Response.json({ message: "Confira os campos da conta." }, { status: 400 });
  const account = await Account.findOneAndUpdate(
    { _id: owner.accountId, userId: owner.userId },
    { $set: { ...input, dueDate: new Date(`${input.dueDate}T12:00:00.000Z`) } },
    { new: true, runValidators: true },
  ).lean();
  if (!account) return Response.json({ message: "Conta não encontrada." }, { status: 404 });
  revalidatePath("/dashboard");
  return Response.json({
    id, name: account.name, dueDate: account.dueDate.toISOString().slice(0, 10),
    amount: account.amount, description: account.description ?? "",
    reminderDays: account.reminderDays, paid: account.paid,
    paidAt: account.paidAt?.toISOString() ?? null,
  });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const owner = await getOwner(id);
  if (!owner) return Response.json({ message: "Sessão inválida ou conta não encontrada." }, { status: 401 });

  const account = await Account.findOneAndDelete({ _id: owner.accountId, userId: owner.userId });
  if (!account) return Response.json({ message: "Conta não encontrada." }, { status: 404 });
  revalidatePath("/dashboard");
  return Response.json({ message: "Conta excluída." });
}
