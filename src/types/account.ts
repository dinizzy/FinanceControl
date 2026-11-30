export type AccountRecord = {
  id: string;
  name: string;
  dueDate: string;
  amount: number;
  description: string;
  reminderDays: number;
  paid: boolean;
  paidAt: string | null;
};

export type AccountInput = {
  name: string;
  dueDate: string;
  amount: number;
  description: string;
  reminderDays: number;
};
