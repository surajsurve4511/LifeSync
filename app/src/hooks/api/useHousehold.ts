import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow } from '@/lib/db';

const KEY = 'household';

export function useChores() { return useQuery({ queryKey: [KEY, 'chores'], queryFn: () => selectAll('chores') }); }
export function useAddChore() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('chores', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'chores'] }) }); }
export function useUpdateChore() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('chores', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'chores'] }) }); }
export function useDeleteChore() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('chores', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'chores'] }) }); }

export function useInventory() { return useQuery({ queryKey: [KEY, 'inventory'], queryFn: () => selectAll('inventory') }); }
export function useAddInventory() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('inventory', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'inventory'] }) }); }
export function useUpdateInventory() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('inventory', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'inventory'] }) }); }
export function useDeleteInventory() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('inventory', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'inventory'] }) }); }

export function useShopping() { return useQuery({ queryKey: [KEY, 'shopping'], queryFn: () => selectAll('shopping_lists') }); }
export function useAddShopping() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('shopping_lists', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'shopping'] }) }); }
export function useUpdateShopping() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('shopping_lists', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'shopping'] }) }); }

export function useContacts() { return useQuery({ queryKey: [KEY, 'contacts'], queryFn: () => selectAll('home_contacts') }); }
export function useAddContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('home_contacts', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'contacts'] }) }); }
export function useDeleteContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('home_contacts', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'contacts'] }) }); }

// /GOAL EXPANSION
export function useMaintenanceMatrix() { return useQuery({ queryKey: [KEY, 'maintenance'], queryFn: () => selectAll('maintenance_matrix') }); }
export function useAddMaintenance() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('maintenance_matrix', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'maintenance'] }) }); }
export function useUpdateMaintenance() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('maintenance_matrix', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'maintenance'] }) }); }
export function useDeleteMaintenance() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('maintenance_matrix', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'maintenance'] }) }); }

export function useDocumentExpirations() { return useQuery({ queryKey: [KEY, 'docs'], queryFn: () => selectAll('document_expirations') }); }
export function useAddDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('document_expirations', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'docs'] }) }); }
export function useUpdateDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('document_expirations', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'docs'] }) }); }
export function useDeleteDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('document_expirations', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'docs'] }) }); }

export function useHouseholdMembers() { return useQuery({ queryKey: [KEY, 'members'], queryFn: async () => [{ id: '1', name: 'Partner 1' }] }); }
export function useCreateHouseholdMember() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => {} }); }
export function useCreateChoresList() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => {} }); }
export function useUpdateChoresList() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => {} }); }
export function useHouseholdSettings() { return useQuery({ queryKey: [KEY, 'settings'], queryFn: async () => ({}) }); }
export function useUpdateHouseholdSettings() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => {} }); }
