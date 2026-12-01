import { useState } from "react";
import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useCalendarEvents, useCreateCalendarEvent, useDeleteCalendarEvent } from "@/hooks/api/useCalendar";

export default function SharedCalendarPage() {
  const [event, setEvent] = useState({ title: "", date: "", time: "", type: "personal" });
  const { data, isLoading } = useCalendarEvents();
  const create = useCreateCalendarEvent(); const del = useDeleteCalendarEvent();
  const events = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center"><Calendar className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Shared Calendar</h1><p className="text-sm text-muted-foreground">Stay in sync together</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">📅 Events</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-5 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Event title..." value={event.title} onChange={e => setEvent(p=>({...p, title: e.target.value}))} />
          <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={event.date} onChange={e => setEvent(p=>({...p, date: e.target.value}))} />
          <input type="time" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={event.time} onChange={e => setEvent(p=>({...p, time: e.target.value}))} />
          <select className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={event.type} onChange={e => setEvent(p=>({...p, type: e.target.value}))}>
            <option value="personal">Personal</option><option value="work">Work</option><option value="couple">Couple</option><option value="family">Family</option>
          </select>
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (event.title.trim()) { create.mutate(event); setEvent({ title: "", date: "", time: "", type: "personal" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : events.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No events — add your schedule! 📅</p> : (
          <div className="space-y-2">{events.map((e: any) => (
            <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1"><p className="text-sm font-medium">{e.title}</p><p className="text-xs text-muted-foreground">{e.date ? new Date(e.date).toLocaleDateString() : ''} {e.time || ''}</p></div>
              <Badge variant="secondary" className="text-[10px] capitalize">{e.type || 'personal'}</Badge>
              <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(e.id)}>✕</button>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
