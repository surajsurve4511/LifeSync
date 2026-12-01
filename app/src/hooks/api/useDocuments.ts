import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'documents';
export function useDocuments() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('documents') }); }
export function useCreateDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('documents', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('documents', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteDocument() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('documents', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
