import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow } from '@/lib/db';

const KEY = 'finances';

export function useAccounts() { return useQuery({ queryKey: [KEY, 'accounts'], queryFn: () => selectAll('financial_accounts') }); }
export function useAddAccount() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('financial_accounts', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'accounts'] }) }); }
export function useUpdateAccount() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('financial_accounts', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'accounts'] }) }); }
export function useDeleteAccount() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('financial_accounts', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'accounts'] }) }); }

export function useTransactions() { return useQuery({ queryKey: [KEY, 'transactions'], queryFn: () => selectAll('transactions', 'date') }); }
export function useAddTransaction() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('transactions', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'transactions'] }) }); }

export function useBudgets() { return useQuery({ queryKey: [KEY, 'budgets'], queryFn: () => selectAll('budgets') }); }
export function useAddBudget() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('budgets', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'budgets'] }) }); }

export function useFinancialGoals() { return useQuery({ queryKey: [KEY, 'goals'], queryFn: () => selectAll('financial_goals') }); }
export function useAddGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('financial_goals', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useUpdateGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('financial_goals', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useDeleteGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('financial_goals', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }

export function useDebts() { return useQuery({ queryKey: [KEY, 'debts'], queryFn: () => selectAll('debts') }); }
export function useAddDebt() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('debts', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'debts'] }) }); }
export function useUpdateDebt() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('debts', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'debts'] }) }); }

export function useSubscriptions() { return useQuery({ queryKey: [KEY, 'subs'], queryFn: () => selectAll('subscriptions') }); }
export function useAddSubscription() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('subscriptions', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'subs'] }) }); }
export function useDeleteSubscription() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('subscriptions', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'subs'] }) }); }

// /GOAL EXPANSION
export function useSlushFunds() { return useQuery({ queryKey: [KEY, 'slush'], queryFn: () => selectAll('slush_funds') }); }
export function useAddSlushFund() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('slush_funds', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'slush'] }) }); }
export function useUpdateSlushFund() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('slush_funds', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'slush'] }) }); }
export function useDeleteSlushFund() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('slush_funds', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'slush'] }) }); }

export const useAccountsSummary = useAccounts;
export const useAddFinancialGoal = useAddGoal;
export const useBudgetStatus = useBudgets;
export const useUpdateBudget = useBudgets;
