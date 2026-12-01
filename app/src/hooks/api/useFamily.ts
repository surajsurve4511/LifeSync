import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, selectSingle, insertRow, updateRow, deleteRow, selectAllUser, insertRowUser } from '@/lib/db';

const KEY = 'family';

export function useFamilyReadiness() { return useQuery({ queryKey: [KEY, 'readiness'], queryFn: () => selectSingle('family_readiness') }); }
export function useUpdateReadiness() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('family_readiness', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'readiness'] }) }); }

export function useFertilityTracking() { return useQuery({ queryKey: [KEY, 'fertility'], queryFn: () => selectAllUser('fertility_tracking') }); }
export function useLogFertility() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRowUser('fertility_tracking', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'fertility'] }) }); }

export function usePregnancyTracking() { return useQuery({ queryKey: [KEY, 'pregnancy'], queryFn: () => selectSingle('pregnancy_tracking') }); }
export function useUpdatePregnancy() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('pregnancy_tracking', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'pregnancy'] }) }); }

export function useChildren() { return useQuery({ queryKey: [KEY, 'children'], queryFn: () => selectAll('children') }); }
export function useAddChild() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('children', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'children'] }) }); }
export function useUpdateChild() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('children', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'children'] }) }); }
export function useDeleteChild() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('children', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'children'] }) }); }

export function useEldercareContacts() { return useQuery({ queryKey: [KEY, 'eldercare'], queryFn: () => selectAll('eldercare_contacts') }); }
export function useAddEldercareContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('eldercare_contacts', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'eldercare'] }) }); }
export function useDeleteEldercareContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('eldercare_contacts', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'eldercare'] }) }); }

export function useFamilyTraditions() { return useQuery({ queryKey: [KEY, 'traditions'], queryFn: () => selectAll('family_traditions') }); }
export function useAddFamilyTradition() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('family_traditions', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'traditions'] }) }); }
export function useDeleteFamilyTradition() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('family_traditions', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'traditions'] }) }); }

// /GOAL EXPANSION
export function useTrustedNetwork() { return useQuery({ queryKey: [KEY, 'trusted'], queryFn: () => selectAll('trusted_network') }); }
export function useAddTrustedNetwork() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('trusted_network', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'trusted'] }) }); }
export function useUpdateTrustedNetwork() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('trusted_network', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'trusted'] }) }); }
export function useDeleteTrustedNetwork() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('trusted_network', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'trusted'] }) }); }

export function useChildMilestones() { return useQuery({ queryKey: [KEY, 'milestones'], queryFn: () => selectAll('child_milestones') }); }
export function useAddChildMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('child_milestones', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }
export function useUpdateChildMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('child_milestones', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }
export function useDeleteChildMilestone() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('child_milestones', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'milestones'] }) }); }

export const useFamilyMembers = useFamilyReadiness;
export const useCreateFamilyMember = useAddEldercareContact;
export const useChildProfiles = useChildren;
export const usePregnancyJourney = usePregnancyTracking;
export const useFertilityData = useFertilityTracking;
export function useVaccinationSchedule() { return useQuery({ queryKey: [KEY, 'vacc'], queryFn: async () => [] }); }
