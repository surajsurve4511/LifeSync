import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow, selectSingleUser, insertRowUser, selectAllUser } from '@/lib/db';

const KEY = 'health';

export function useHealthProfile() { return useQuery({ queryKey: [KEY, 'profile'], queryFn: () => selectSingleUser('health_profiles') }); }
export function useUpdateHealthProfile() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('health_profiles', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'profile'] }) }); }

export function useMedications() { return useQuery({ queryKey: [KEY, 'meds'], queryFn: () => selectAllUser('medications') }); }
export function useAddMedication() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('medications', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meds'] }) }); }
export function useUpdateMedication() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('medications', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meds'] }) }); }

export function useHealthMetrics() { return useQuery({ queryKey: [KEY, 'metrics'], queryFn: () => selectAllUser('health_metrics') }); }
export function useLogMetric() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('health_metrics', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'metrics'] }) }); }
export const useLogHealthMetric = useLogMetric;

export function useLabResults() { return useQuery({ queryKey: [KEY, 'labs'], queryFn: () => selectAllUser('lab_results') }); }
export function useAddLabResult() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('lab_results', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'labs'] }) }); }

export function useHealthAppointments() { return useQuery({ queryKey: [KEY, 'appts'], queryFn: async () => [] }); }
export function useMentalHealthCheckins() { return useQuery({ queryKey: [KEY, 'mental'], queryFn: () => selectAllUser('health_metrics') }); }
export function useNutritionLog() { return useQuery({ queryKey: [KEY, 'nutrition'], queryFn: async () => [] }); }
