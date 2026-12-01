import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, selectAllUser, insertRowUser } from '@/lib/db';
const KEY = 'mindfulness';
export function useMeditationSessions() { return useQuery({ queryKey: [KEY, 'sessions'], queryFn: () => selectAllUser('meditation_sessions') }); }
export function useLogMeditationSession() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('meditation_sessions', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useMeditationStats() { return useQuery({ queryKey: [KEY, 'stats'], queryFn: async () => ({ totalSessions: 0, totalMinutes: 0 }) }); }
export function useAffirmations() { return useQuery({ queryKey: [KEY, 'affirmations'], queryFn: () => selectAll('affirmations') }); }
export function useAddAffirmation() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('affirmations', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'affirmations'] }) }); }
export function useToggleFavoriteAffirmation() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, isFavorite }: any) => updateRow('affirmations', id, { isFavorite }), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'affirmations'] }) }); }
