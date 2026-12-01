import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'notes';
export function useNotes() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('notes') }); }
export function useCreateNote() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('notes', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateNote() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('notes', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteNote() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('notes', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useToggleNotePin() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, pinned }: any) => updateRow('notes', id, { pinned }), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
