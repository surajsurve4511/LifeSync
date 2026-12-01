import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow, selectAllUser, insertRowUser, updateRowUser, deleteRowUser } from '@/lib/db';

const KEY = 'health';

// ── Shared Couple Health State (e.g. tracking both partners) ──
export function useHealthMetrics() { return useQuery({ queryKey: [KEY, 'metrics'], queryFn: () => selectAll('health_metrics', 'date') }); }
export function useAddHealthMetric() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('health_metrics', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'metrics'] }) }); }

export function useMedications() { return useQuery({ queryKey: [KEY, 'meds'], queryFn: () => selectAll('medications') }); }
export function useAddMedication() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('medications', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meds'] }) }); }
export function useUpdateMedication() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('medications', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meds'] }) }); }
export function useDeleteMedication() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('medications', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meds'] }) }); }

export function useAppointments() { return useQuery({ queryKey: [KEY, 'appointments'], queryFn: () => selectAll('appointments', 'datetime') }); }
export function useAddAppointment() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('appointments', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'appointments'] }) }); }
export function useUpdateAppointment() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('appointments', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'appointments'] }) }); }
export function useDeleteAppointment() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('appointments', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'appointments'] }) }); }

export function useWorkoutLogs() { return useQuery({ queryKey: [KEY, 'workouts'], queryFn: () => selectAll('workout_logs', 'date') }); }
export function useAddWorkoutLog() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('workout_logs', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'workouts'] }) }); }

export function useMealPlans() { return useQuery({ queryKey: [KEY, 'meals'], queryFn: () => selectAll('meal_plans') }); }
export function useAddMealPlan() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('meal_plans', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'meals'] }) }); }

export function useAllergies() { return useQuery({ queryKey: [KEY, 'allergies'], queryFn: () => selectAll('allergies') }); }
export function useAddAllergy() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('allergies', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'allergies'] }) }); }
export function useDeleteAllergy() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('allergies', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'allergies'] }) }); }

export function useHomeRemedies() { return useQuery({ queryKey: [KEY, 'remedies'], queryFn: () => selectAll('home_remedies') }); }
export function useAddHomeRemedy() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('home_remedies', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'remedies'] }) }); }
export function useDeleteHomeRemedy() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('home_remedies', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'remedies'] }) }); }

// /GOAL EXPANSION
export function usePreventativeScreenings() { return useQuery({ queryKey: [KEY, 'screenings'], queryFn: () => selectAll('preventative_screenings') }); }
export function useAddScreening() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('preventative_screenings', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'screenings'] }) }); }
export function useUpdateScreening() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('preventative_screenings', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'screenings'] }) }); }
export function useDeleteScreening() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('preventative_screenings', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'screenings'] }) }); }

export function useMedicalHistoryTree() { return useQuery({ queryKey: [KEY, 'history-tree'], queryFn: () => selectAll('medical_history_tree') }); }
export function useAddMedicalHistory() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('medical_history_tree', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'history-tree'] }) }); }
export function useDeleteMedicalHistory() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('medical_history_tree', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'history-tree'] }) }); }

// Backwards compatibility exports
export const useDailyMetrics = useHealthMetrics;
export const useLogDailyMetric = useAddHealthMetric;
export const useHealthProfiles = useAllergies; 
export const useCreateHealthProfile = useAddAllergy;
export const useUpcomingAppointments = useAppointments;
export const useFitnessGoals = useWorkoutLogs;
export const useDietaryPreferences = useMealPlans;
