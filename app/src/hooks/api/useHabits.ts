import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'habits';
export function useHabits() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('habits') }); }
export function useCreateHabit() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('habits', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateHabit() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('habits', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteHabit() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('habits', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useToggleHabitCompletion() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('habit_completions', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useHabitCompletions(habitId: string) { return useQuery({ queryKey: [KEY, 'comp', habitId], queryFn: async () => [] }); }
