import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'inventory';
export function useInventoryRooms() { return useQuery({ queryKey: [KEY, 'rooms'], queryFn: () => selectAll('inventory_rooms') }); }
export function useCreateRoom() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('inventory_rooms', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateRoom() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('inventory_rooms', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteRoom() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('inventory_rooms', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useAddInventoryItem() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('inventory_items', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateInventoryItem() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('inventory_items', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteInventoryItem() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('inventory_items', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useInventorySummary() { return useQuery({ queryKey: [KEY, 'summary'], queryFn: async () => ({ totalRooms: 0, totalItems: 0 }) }); }
