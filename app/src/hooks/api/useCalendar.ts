import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { selectAll, insertRow, updateRow, deleteRow } from '@/lib/db';
const KEY = 'calendar';
export function useCalendarEvents(month?: string) { return useQuery({ queryKey: [KEY, month], queryFn: () => selectAll('calendar_events') }); }
export function useCreateCalendarEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: (d: any) => insertRow('calendar_events', d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useUpdateCalendarEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, ...d }: any) => updateRow('calendar_events', id, d), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
export function useDeleteCalendarEvent() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteRow('calendar_events', id), onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }) }); }
