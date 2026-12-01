import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'trips';
export function useTrips() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('trips') }); }
export function useCreateTrip() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('trips', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateTrip() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('trips', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteTrip() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('trips', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useTripBookings(tripId: string) { return useQuery({ queryKey: [KEY, 'bookings', tripId], queryFn: async () => [] }); }
export function useAddTripBooking() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('trip_bookings', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useTripPackingList(tripId: string) { return useQuery({ queryKey: [KEY, 'packing', tripId], queryFn: async () => [] }); }
export function useAddPackingItem() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('packing_items', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useTogglePacked() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, packed }: any) => updateRow('packing_items', id, { packed }), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
