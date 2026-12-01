import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'journal';
export function useJournalEntries() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('journal_entries') }); }
export function useCreateJournalEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('journal_entries', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateJournalEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('journal_entries', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteJournalEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('journal_entries', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useGratitudeJournal() { return useQuery({ queryKey: [KEY, 'gratitude'], queryFn: () => selectAll('gratitude_journal_entries') }); }
export function useAddGratitudeEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('gratitude_journal_entries', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'gratitude'] }) }); }
