"use client";

import { create } from "zustand";

type DashboardState = {
  accountModalOpen: boolean;
  selectedAccountId: string | null;
  selectedDate: string;
  openCreateModal: () => void;
  openEditModal: (accountId: string) => void;
  closeAccountModal: () => void;
  selectDate: (date: string) => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  accountModalOpen: false,
  selectedAccountId: null,
  selectedDate: new Date().toISOString().slice(0, 10),
  openCreateModal: () => set({ accountModalOpen: true, selectedAccountId: null }),
  openEditModal: (accountId) => set({ accountModalOpen: true, selectedAccountId: accountId }),
  closeAccountModal: () => set({ accountModalOpen: false, selectedAccountId: null }),
  selectDate: (selectedDate) => set({ selectedDate }),
}));
