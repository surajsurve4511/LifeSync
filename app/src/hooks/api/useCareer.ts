import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAllUser, insertRowUser, selectSingleUser, insertRow, selectAll, deleteRow, updateRow } from '@/lib/db';

const KEY = 'career';

export function useCareerProfile() { return useQuery({ queryKey: [KEY, 'profile'], queryFn: () => selectSingleUser('career_profiles') }); }
export function useUpdateCareerProfile() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('career_profiles', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'profile'] }) }); }

export function useSkills() { return useQuery({ queryKey: [KEY, 'skills'], queryFn: () => selectAllUser('skills') }); }
export function useAddSkill() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('skills', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'skills'] }) }); }
export function useUpdateSkill() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('skills', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'skills'] }) }); }
export function useDeleteSkill() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('skills', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'skills'] }) }); }

export function useLearningItems() { return useQuery({ queryKey: [KEY, 'learning'], queryFn: () => selectAllUser('learning_items') }); }
export function useAddLearning() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('learning_items', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'learning'] }) }); }
export function useUpdateLearning() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('learning_items', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'learning'] }) }); }

export function useJobApplications() { return useQuery({ queryKey: [KEY, 'jobs'], queryFn: () => selectAllUser('job_applications') }); }
export function useAddApplication() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('job_applications', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'jobs'] }) }); }
export function useUpdateApplication() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('job_applications', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'jobs'] }) }); }

export const useCareerGoals = useSkills;
export function useCreateCareerGoal() { return useAddSkill(); }
export const useSkillsInventory = useSkills;
export const useLearningPlan = useLearningItems;
export function useWorkLifeBalance() { return useQuery({ queryKey: [KEY, 'balance'], queryFn: async () => null }); }
export function useIncomeGrowth() { return useQuery({ queryKey: [KEY, 'income'], queryFn: async () => [] }); }
export function useSideHustles() { return useQuery({ queryKey: [KEY, 'hustles'], queryFn: async () => [] }); }
