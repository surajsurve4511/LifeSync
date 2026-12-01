import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';

const KEY = 'relationship';

export function useHealthScores() { return useQuery({ queryKey: [KEY, 'scores'], queryFn: () => selectAll('relationship_health_scores') }); }
export function useRecordHealthScore() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('relationship_health_scores', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'scores'] }) }); }

export function useLoveLanguages() { return useQuery({ queryKey: [KEY, 'love-lang'], queryFn: () => selectAll('love_language_profiles') }); }
export function useUpdateLoveLanguage() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('love_language_profiles', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'love-lang'] }) }); }

export function useGratitude() { return useQuery({ queryKey: [KEY, 'gratitude'], queryFn: () => selectAll('gratitude_wall') }); }
export function useAddGratitude() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('gratitude_wall', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'gratitude'] }) }); }

export function useDateIdeas() { return useQuery({ queryKey: [KEY, 'dates'], queryFn: () => selectAll('date_ideas') }); }
export function useAddDateIdea() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('date_ideas', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'dates'] }) }); }
export function useUpdateDateIdea() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('date_ideas', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'dates'] }) }); }

// /GOAL EXPANSION
export function useConflictResolutions() { return useQuery({ queryKey: [KEY, 'conflict'], queryFn: () => selectAll('conflict_resolution') }); }
export function useAddConflictResolution() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('conflict_resolution', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'conflict'] }) }); }
export function useUpdateConflictResolution() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('conflict_resolution', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'conflict'] }) }); }
export function useDeleteConflictResolution() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('conflict_resolution', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'conflict'] }) }); }

export function useDateNightIdeas() { return useQuery({ queryKey: [KEY, 'date-nights'], queryFn: () => selectAll('date_night_ideas') }); }
export function useAddDateNightIdea() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('date_night_ideas', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'date-nights'] }) }); }
export function useUpdateDateNightIdea() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('date_night_ideas', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'date-nights'] }) }); }

export function useMilestones() { return useQuery({ queryKey: [KEY, 'milestones'], queryFn: () => selectAll('relationship_milestones') }); }
export function useAddMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('relationship_milestones', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }
export function useUpdateMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('relationship_milestones', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }
export function useDeleteMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('relationship_milestones', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }

export function useTimeCapsules() { return useQuery({ queryKey: [KEY, 'capsules'], queryFn: () => selectAll('time_capsules') }); }
export function useCreateTimeCapsule() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('time_capsules', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'capsules'] }) }); }
export function useOpenTimeCapsule() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => updateRow('time_capsules', id, { opened: true }), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'capsules'] }) }); }

export function useLoveLetters() { return useQuery({ queryKey: [KEY, 'letters'], queryFn: () => selectAll('love_letters') }); }
export function useCreateLoveLetter() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('love_letters', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'letters'] }) }); }

export function usePeriods() { return useQuery({ queryKey: [KEY, 'periods'], queryFn: () => selectAll('period_tracking') }); }
export function useLogPeriod() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('period_tracking', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'periods'] }) }); }

export function useIntimacyLog() { return useQuery({ queryKey: [KEY, 'intimacy'], queryFn: () => selectAll('intimacy_tracking') }); }
export function useLogIntimacy() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('intimacy_tracking', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'intimacy'] }) }); }

export function useIntimacyWishlist() { return useQuery({ queryKey: [KEY, 'intimacy-wishlist'], queryFn: () => selectAll('intimacy_wishlist') }); }
export function useAddIntimacyWish() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('intimacy_wishlist', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'intimacy-wishlist'] }) }); }
export function useUpdateIntimacyWish() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('intimacy_wishlist', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'intimacy-wishlist'] }) }); }
