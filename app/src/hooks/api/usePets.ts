import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'pets';
export function usePets() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('pets') }); }
export function useCreatePet() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('pets', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdatePet() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('pets', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeletePet() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('pets', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function usePetVaccinations(petId: string) { return useQuery({ queryKey: [KEY, 'vacc', petId], queryFn: async () => [] }); }
export function useAddPetVaccination() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('pet_vaccinations', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function usePetFeeding(petId: string) { return useQuery({ queryKey: [KEY, 'feed', petId], queryFn: async () => null }); }
export function useUpsertPetFeeding() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('pet_feeding', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function usePetExpenses() { return useQuery({ queryKey: [KEY, 'expenses'], queryFn: () => selectAll('pet_expenses') }); }
export function useAddPetExpense() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('pet_expenses', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
