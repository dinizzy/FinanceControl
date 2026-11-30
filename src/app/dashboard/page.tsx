import { redirect } from "next/navigation";
import { auth } from "../../../auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Account } from "@/models/account";
import { AccountBoard } from "@/components/dashboard/account-board";
import type { AccountRecord } from "@/types/account";

export const instant = false;

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await connectToDatabase();
  const records = await Account.find({ userId: session.user.id }).sort({ dueDate: 1, createdAt: -1 }).lean();
  const accounts: AccountRecord[] = records.map((account) => ({
    id: account._id.toString(),
    name: account.name,
    dueDate: account.dueDate.toISOString().slice(0, 10),
    amount: account.amount,
    description: account.description ?? "",
    reminderDays: account.reminderDays,
    paid: account.paid,
    paidAt: account.paidAt?.toISOString() ?? null,
  }));

  return <AccountBoard accounts={accounts} userName={session.user.name ?? ""} />;
}
