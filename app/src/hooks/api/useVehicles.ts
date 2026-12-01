import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'vehicles';
export function useVehicles() { return useQuery({ queryKey: [KEY], queryFn: () => selectAll('vehicles') }); }
export function useCreateVehicle() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('vehicles', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateVehicle() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('vehicles', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteVehicle() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('vehicles', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useVehicleServiceLog(vehicleId: string) { return useQuery({ queryKey: [KEY, 'service', vehicleId], queryFn: async () => [] }); }
export function useAddServiceEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('vehicle_service_log', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useVehicleFuelLog(vehicleId: string) { return useQuery({ queryKey: [KEY, 'fuel', vehicleId], queryFn: async () => [] }); }
export function useAddFuelEntry() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('fuel_log', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useVehicleReminders() { return useQuery({ queryKey: [KEY, 'reminders'], queryFn: async () => [] }); }
