import type { AccountInput } from "@/types/account";

export function parseAccountInput(value: unknown): AccountInput | null {
  if (!value || typeof value !== "object") return null;
  const body = value as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const dueDate = typeof body.dueDate === "string" ? body.dueDate : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const amount = typeof body.amount === "number" ? body.amount : Number(body.amount);
  const reminderDays = typeof body.reminderDays === "number" ? body.reminderDays : Number(body.reminderDays);
  const date = new Date(`${dueDate}T12:00:00.000Z`);

  if (
    name.length < 2 || name.length > 100 ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dueDate) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dueDate ||
    !Number.isFinite(amount) || amount < 0 || amount > 1_000_000_000 ||
    description.length > 500 ||
    !Number.isInteger(reminderDays) || reminderDays < 0 || reminderDays > 90
  ) return null;

  return { name, dueDate, amount, description, reminderDays };
}
