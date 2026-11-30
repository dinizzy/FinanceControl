"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, CirclePlus, Clock3, Plus, ReceiptText, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDashboardStore } from "@/store/dashboard-store";
import type { AccountInput, AccountRecord } from "@/types/account";

const todayString = () => {
  const now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
};
const fromDateString = (value: string) => new Date(value + "T12:00:00");
const dateString = (value: Date) => value.getFullYear() + "-" + String(value.getMonth() + 1).padStart(2, "0") + "-" + String(value.getDate()).padStart(2, "0");
const formatDate = (value: string) => new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(fromDateString(value));
const money = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
const daysUntil = (value: string) => Math.round((new Date(value + "T00:00:00.000Z").getTime() - new Date(todayString() + "T00:00:00.000Z").getTime()) / 86400000);

function dueLabel(value: string) {
  const days = daysUntil(value);
  if (days < 0) return "Vencida há " + Math.abs(days) + (Math.abs(days) === 1 ? " dia" : " dias");
  if (days === 0) return "Vence hoje";
  if (days === 1) return "Vence amanhã";
  return "Vence em " + days + " dias";
}

function AccountCard({ account, paid = false, onClick }: { account: AccountRecord; paid?: boolean; onClick: () => void }) {
  const days = daysUntil(account.dueDate);
  return (
    <button type="button" onClick={onClick} className="group min-w-[230px] flex-1 rounded-2xl border-2 border-emerald-900/15 bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:max-w-[300px]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><ReceiptText className="size-5" /></div>
        <span className={"rounded-full px-2.5 py-1 text-xs font-semibold " + (paid ? "bg-emerald-100 text-emerald-800" : days < 0 ? "bg-red-100 text-red-700" : days <= 3 ? "bg-amber-100 text-amber-800" : "bg-muted text-muted-foreground")}>{paid ? "Paga" : dueLabel(account.dueDate)}</span>
      </div>
      <p className="mt-4 truncate font-semibold" title={account.name}>{account.name}</p>
      <p className="mt-1 text-xl font-semibold tracking-tight">{money(account.amount)}</p>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><CalendarDays className="size-4" />{formatDate(account.dueDate)}</p>
    </button>
  );
}

function Calendar({ accounts }: { accounts: AccountRecord[] }) {
  const selectedDate = useDashboardStore((state) => state.selectedDate);
  const selectDate = useDashboardStore((state) => state.selectDate);
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const date = fromDateString(todayString());
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const offset = (monthStart.getDay() + 6) % 7;
  const cellCount = Math.ceil((offset + new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate()) / 7) * 7;
  const cells = Array.from({ length: cellCount }, (_, index) => new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), index - offset + 1));
  const dueDates = useMemo(() => new Set(accounts.map((account) => account.dueDate)), [accounts]);
  const dayAccounts = accounts.filter((account) => account.dueDate === selectedDate);

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold">Calendário de vencimentos</h2><p className="mt-1 text-sm text-muted-foreground">Selecione um dia para consultar contas pendentes e pagas.</p></div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Mês anterior" onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}><ChevronLeft /></Button>
          <span className="min-w-32 text-center text-sm font-semibold capitalize">{new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(visibleMonth)}</span>
          <Button variant="outline" size="icon" aria-label="Próximo mês" onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}><ChevronRight /></Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => <div key={day} className="py-2 text-center text-xs font-medium text-muted-foreground">{day}</div>)}
        {cells.map((date) => {
          const key = dateString(date);
          const inMonth = date.getMonth() === visibleMonth.getMonth();
          const isSelected = selectedDate === key;
          const hasAccount = dueDates.has(key);
          return <button key={key} type="button" onClick={() => selectDate(key)} aria-pressed={isSelected} className={"relative flex min-h-11 flex-col items-center justify-center rounded-xl text-sm transition sm:min-h-14 " + (isSelected ? "bg-emerald-700 font-semibold text-white" : inMonth ? "hover:bg-emerald-50" : "text-muted-foreground/40 hover:bg-muted")}>
            {date.getDate()}{hasAccount && <span className={"mt-1 size-1.5 rounded-full " + (isSelected ? "bg-white" : "bg-emerald-600")} />}
          </button>;
        })}
      </div>
      <div className="mt-6 border-t pt-5">
        <h3 className="font-semibold">{formatDate(selectedDate)}</h3>
        {dayAccounts.length ? <div className="mt-3 space-y-2">{dayAccounts.map((account) => <div key={account.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-4 py-3"><div className="min-w-0"><p className="truncate font-medium">{account.name}</p><p className="text-sm text-muted-foreground">{account.paid ? "Paga" : "Pendente"}</p></div><span className="shrink-0 font-semibold">{money(account.amount)}</span></div>)}</div> : <p className="mt-2 text-sm text-muted-foreground">Nenhuma conta registrada para este dia.</p>}
      </div>
    </section>
  );
}

function AccountModal({ account, onClose, onSave, onDelete, onPaid, busy }: {
  account: AccountRecord | null;
  onClose: () => void;
  onSave: (input: AccountInput) => Promise<void>;
  onDelete: () => Promise<void>;
  onPaid: (paid: boolean) => Promise<void>;
  busy: boolean;
}) {
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      await onSave({
        name: String(data.get("name") ?? "").trim(),
        dueDate: String(data.get("dueDate") ?? ""),
        amount: Number(data.get("amount")),
        description: String(data.get("description") ?? "").trim(),
        reminderDays: Number(data.get("reminderDays")),
      });
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Não foi possível salvar a conta."); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
      <section role="dialog" aria-modal="true" aria-labelledby="account-modal-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border bg-card p-5 shadow-xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4"><div><h2 id="account-modal-title" className="text-xl font-semibold">{account ? "Detalhes da conta" : "Cadastrar conta"}</h2><p className="mt-1 text-sm text-muted-foreground">Informe os dados e acompanhe o vencimento no calendário.</p></div><Button variant="ghost" size="icon" aria-label="Fechar" onClick={onClose}><X /></Button></div>
        <form className="space-y-4" onSubmit={submit}>
          <div className="space-y-2"><label htmlFor="account-name" className="text-sm font-medium">Nome da conta</label><Input id="account-name" name="name" defaultValue={account?.name} placeholder="Ex.: Conta de luz" minLength={2} maxLength={100} required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><label htmlFor="account-date" className="text-sm font-medium">Data de vencimento</label><Input id="account-date" name="dueDate" type="date" defaultValue={account?.dueDate} required /></div>
            <div className="space-y-2"><label htmlFor="account-amount" className="text-sm font-medium">Valor (R$)</label><Input id="account-amount" name="amount" type="number" min="0" step="0.01" defaultValue={account?.amount} placeholder="0,00" required /></div>
          </div>
          <div className="space-y-2"><label htmlFor="account-description" className="text-sm font-medium">Descrição <span className="font-normal text-muted-foreground">(opcional)</span></label><textarea id="account-description" name="description" defaultValue={account?.description} maxLength={500} rows={3} placeholder="Observação sobre esta conta" className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" /></div>
          <div className="space-y-2"><label htmlFor="account-reminder" className="text-sm font-medium">Avisar quantos dias antes?</label><Input id="account-reminder" name="reminderDays" type="number" min="0" max="90" defaultValue={account?.reminderDays ?? 3} required /><p className="text-xs text-muted-foreground">O prazo de aviso é salvo para esta conta.</p></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2">{account && <><Button type="button" variant="outline" disabled={busy} onClick={() => void onDelete()} className="text-destructive"><Trash2 className="mr-2 size-4" />Excluir</Button><Button type="button" variant="outline" disabled={busy} onClick={() => void onPaid(!account.paid)}><Check className="mr-2 size-4" />{account.paid ? "Marcar pendente" : "Marcar paga"}</Button></>}</div>
            <div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={onClose} disabled={busy}>Cancelar</Button><Button type="submit" disabled={busy} className="bg-emerald-700 text-white hover:bg-emerald-800">{busy ? "Salvando..." : account ? "Salvar alterações" : "Cadastrar"}</Button></div>
          </div>
        </form>
      </section>
    </div>
  );
}

export function AccountBoard({ accounts: initialAccounts, userName }: { accounts: AccountRecord[]; userName: string }) {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const modalOpen = useDashboardStore((state) => state.accountModalOpen);
  const selectedAccountId = useDashboardStore((state) => state.selectedAccountId);
  const openCreateModal = useDashboardStore((state) => state.openCreateModal);
  const openEditModal = useDashboardStore((state) => state.openEditModal);
  const closeModal = useDashboardStore((state) => state.closeAccountModal);
  const selectedAccount = accounts.find((account) => account.id === selectedAccountId) ?? null;
  const pending = accounts.filter((account) => !account.paid).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const paid = accounts.filter((account) => account.paid).sort((a, b) => (b.paidAt ?? "").localeCompare(a.paidAt ?? ""));
  const reminders = pending.filter((account) => {
    const days = daysUntil(account.dueDate);
    return days >= 0 && days <= account.reminderDays;
  });

  async function request(url: string, options?: RequestInit) {
    const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...options?.headers } });
    const data = await response.json().catch(() => ({})) as { message?: string };
    if (!response.ok) throw new Error(data.message ?? "Não foi possível concluir a operação.");
    return data;
  }

  async function save(input: AccountInput) {
    setBusy(true); setNotice("");
    try {
      const result = await request(selectedAccount ? "/api/accounts/" + selectedAccount.id : "/api/accounts", {
        method: selectedAccount ? "PATCH" : "POST", body: JSON.stringify(input),
      }) as AccountRecord;
      setAccounts((current) => selectedAccount ? current.map((item) => item.id === result.id ? result : item) : [...current, result]);
      closeModal(); setNotice(selectedAccount ? "Conta atualizada." : "Conta cadastrada.");
    } finally { setBusy(false); }
  }

  async function setPaid(isPaid: boolean) {
    if (!selectedAccount) return;
    setBusy(true); setNotice("");
    try {
      const result = await request("/api/accounts/" + selectedAccount.id, { method: "PATCH", body: JSON.stringify({ paid: isPaid }) }) as { paid: boolean; paidAt: string | null };
      setAccounts((current) => current.map((item) => item.id === selectedAccount.id ? { ...item, ...result } : item));
      closeModal(); setNotice(isPaid ? "Conta marcada como paga." : "Conta voltou para pendentes.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Não foi possível atualizar a conta."); }
    finally { setBusy(false); }
  }

  async function remove() {
    if (!selectedAccount) return;
    setBusy(true); setNotice("");
    try {
      await request("/api/accounts/" + selectedAccount.id, { method: "DELETE" });
      setAccounts((current) => current.filter((item) => item.id !== selectedAccount.id));
      closeModal(); setNotice("Conta excluída.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Não foi possível excluir a conta."); }
    finally { setBusy(false); }
  }

  return (
    <>
      <section className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="text-sm font-medium text-emerald-700">Sua área financeira</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Olá{userName ? ", " + userName : ""}</h1><p className="mt-2 text-muted-foreground">Organize seus vencimentos e acompanhe o que já foi pago.</p></div>
          <Button onClick={openCreateModal} className="h-12 shrink-0 bg-emerald-700 px-5 text-white shadow-sm hover:bg-emerald-800"><Plus className="mr-2 size-5" />Cadastrar conta</Button>
        </div>
        {notice && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}
        {reminders.length > 0 && <aside role="status" className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-4 text-amber-950 sm:px-5"><p className="font-semibold">Lembretes de vencimento</p><p className="mt-1 text-sm">Estas contas estão dentro do prazo de aviso que você definiu:</p><ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">{reminders.map((account) => <li key={account.id}><span className="font-medium">{account.name}</span> — {dueLabel(account.dueDate)}</li>)}</ul></aside>}

        <section aria-labelledby="pending-heading">
          <div className="mb-4 flex items-end justify-between gap-3"><div><h2 id="pending-heading" className="text-xl font-semibold">Contas pendentes</h2><p className="mt-1 text-sm text-muted-foreground">{pending.length} {pending.length === 1 ? "conta aguardando pagamento" : "contas aguardando pagamento"}</p></div><span className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex"><Clock3 className="size-4" />Toque em uma conta para ver as opções</span></div>
          {pending.length ? <div className="flex gap-3 overflow-x-auto pb-3">{pending.map((account) => <AccountCard key={account.id} account={account} onClick={() => openEditModal(account.id)} />)}</div> : <div className="rounded-2xl border-2 border-dashed bg-card px-6 py-8 text-center"><CirclePlus className="mx-auto size-7 text-emerald-700" /><p className="mt-3 font-medium">Sua organização começa aqui</p><p className="mt-1 text-sm text-muted-foreground">Cadastre uma conta para acompanhar o próximo vencimento.</p></div>}
        </section>

        <section aria-labelledby="paid-heading">
          <div className="mb-4"><h2 id="paid-heading" className="text-xl font-semibold">Contas pagas</h2><p className="mt-1 text-sm text-muted-foreground">Histórico das contas já quitadas.</p></div>
          {paid.length ? <div className="flex gap-3 overflow-x-auto pb-3">{paid.map((account) => <AccountCard key={account.id} account={account} paid onClick={() => openEditModal(account.id)} />)}</div> : <div className="rounded-2xl border bg-card px-5 py-6 text-sm text-muted-foreground">As contas pagas aparecerão aqui.</div>}
        </section>

        <Calendar accounts={accounts} />
        <footer className="pb-3 text-center text-xs text-muted-foreground">Os lembretes aparecem no dashboard quando você acessa a aplicação dentro do prazo configurado.</footer>
      </section>
      {modalOpen && <AccountModal key={selectedAccount?.id ?? "new"} account={selectedAccount} onClose={closeModal} onSave={save} onDelete={remove} onPaid={setPaid} busy={busy} />}
    </>
  );
}
