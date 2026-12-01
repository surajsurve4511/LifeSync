import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectSingleUser, insertRowUser, updateRow } from '@/lib/db';
const KEY = 'emergency';
export function useEmergencyInfo() { return useQuery({ queryKey: [KEY], queryFn: () => selectSingleUser('emergency_info') }); }
export function useUpdateEmergencyInfo() { const qc = useQueryClient(); return useMutation({ mutationFn: async (d: any) => { if (d.id) { return updateRow('emergency_info', d.id, d); } return insertRowUser('emergency_info', d); }, onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
