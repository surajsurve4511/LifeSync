import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'social';
export function useSocialEvents() { return useQuery({ queryKey: [KEY, 'events'], queryFn: () => selectAll('social_events') }); }
export function useCreateSocialEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('social_events', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'events'] }) }); }
export function useUpdateSocialEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('social_events', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'events'] }) }); }
export function useDeleteSocialEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('social_events', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'events'] }) }); }

export function useGiftTracker() { return useQuery({ queryKey: [KEY, 'gifts'], queryFn: () => selectAll('gift_tracker') }); }
export function useCreateGift() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('gift_tracker', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'gifts'] }) }); }
export function useUpdateGift() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('gift_tracker', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'gifts'] }) }); }

export function useFriendContacts() { return useQuery({ queryKey: [KEY, 'friends'], queryFn: () => selectAll('friend_contacts') }); }
export function useCreateContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('friend_contacts', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'friends'] }) }); }
export function useUpdateContact() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('friend_contacts', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'friends'] }) }); }
export function useDeleteContact() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('friend_contacts', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY, 'friends'] }) }); }

export const useFriends = useFriendContacts;
export const useAddFriend = useCreateContact;
export function useHostingLog() { return useQuery({ queryKey: [KEY, 'hosting'], queryFn: async () => [] }); }
export function useCommunityGroups() { return useQuery({ queryKey: [KEY, 'groups'], queryFn: async () => [] }); }
