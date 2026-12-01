import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingleUser, insertRow, updateRow, deleteRow, selectAllUser, insertRowUser } from '@/lib/db';
const KEY = 'settings';

export function useSettings() { return useQuery({ queryKey: [KEY], queryFn: () => selectSingleUser('user_settings') }); }
export function useUpdateSettings() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('user_settings', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }

export function useCoupleGoals() { return useQuery({ queryKey: [KEY, 'goals'], queryFn: () => selectAll('couple_goals') }); }
export function useCreateCoupleGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('couple_goals', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useUpdateCoupleGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('couple_goals', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useDeleteCoupleGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('couple_goals', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }

export function useOnboardingStatus() { return useQuery({ queryKey: [KEY, 'onboarding'], queryFn: async () => ({ completed: false }) }); }
export function useSaveOnboardingStep() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('onboarding_responses', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'onboarding'] }) }); }
export function useCompleteOnboarding() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => ({}), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'onboarding'] }) }); }

export function useAcademyProgress() { return useQuery({ queryKey: [KEY, 'academy'], queryFn: () => selectAllUser('academy_progress') }); }
export function useUpdateAcademyProgress() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('academy_progress', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'academy'] }) }); }

export function useNotifications() { return useQuery({ queryKey: [KEY, 'notif'], queryFn: () => selectAllUser('notifications') }); }
export function useMarkNotificationRead() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => updateRow('notifications', id, { read: true }), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'notif'] }) }); }
export function useMarkAllNotificationsRead() { const qc = useQueryClient(); return useMutation({ mutationFn: async () => ({}), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'notif'] }) }); }
