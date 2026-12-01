import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'future';
export function useLifeGoals() { return useQuery({ queryKey: [KEY, 'goals'], queryFn: () => selectAll('life_goals') }); }
export function useCreateLifeGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('life_goals', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useUpdateLifeGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('life_goals', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }
export function useDeleteLifeGoal() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('life_goals', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'goals'] }) }); }

export function useBucketList() { return useQuery({ queryKey: [KEY, 'bucket'], queryFn: () => selectAll('bucket_list') }); }
export function useAddBucketItem() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('bucket_list', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'bucket'] }) }); }
export function useUpdateBucketItem() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('bucket_list', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'bucket'] }) }); }

export function useRetirementPlanning() { return useQuery({ queryKey: [KEY, 'retire'], queryFn: () => selectSingle('retirement_planning') }); }
export function useUpdateRetirement() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('retirement_planning', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'retire'] }) }); }
export const useRetirementPlan = useRetirementPlanning;
export function useFiveYearPlan() { return useQuery({ queryKey: [KEY, 'fiveyr'], queryFn: async () => [] }); }
export function useLifeVision() { return useQuery({ queryKey: [KEY, 'vision'], queryFn: async () => null }); }
