import { useState } from "react";
import { Plane } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useTrips, useCreateTrip, useDeleteTrip } from "@/hooks/api/useTrips";

export default function TripPlannerPage() {
  const [trip, setTrip] = useState({ destination: "", startDate: "", endDate: "", budget: "" });
  const { data, isLoading } = useTrips();
  const create = useCreateTrip(); const del = useDeleteTrip();
  const trips = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center"><Plane className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Trip Planner</h1><p className="text-sm text-muted-foreground">Plan your adventures together</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">✈️ Trips</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-5 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Destination..." value={trip.destination} onChange={e => setTrip(p=>({...p, destination: e.target.value}))} />
          <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Start" value={trip.startDate} onChange={e => setTrip(p=>({...p, startDate: e.target.value}))} />
          <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="End" value={trip.endDate} onChange={e => setTrip(p=>({...p, endDate: e.target.value}))} />
          <input type="number" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Budget..." value={trip.budget} onChange={e => setTrip(p=>({...p, budget: e.target.value}))} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (trip.destination.trim()) { create.mutate({ ...trip, budget: Number(trip.budget) || 0 }); setTrip({ destination: "", startDate: "", endDate: "", budget: "" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : trips.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No trips planned — explore the world! ✈️</p> : (
          <div className="space-y-3">{trips.map((t: any) => (
            <div key={t.id} className="p-4 rounded-xl bg-muted/30">
              <div className="flex justify-between">
                <p className="text-sm font-semibold">📍 {t.destination}</p>
                <div className="flex items-center gap-2">
                  {t.budget && <span className="text-xs text-mint font-medium">${Number(t.budget).toLocaleString()}</span>}
                  <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(t.id)}>✕</button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{t.startDate ? new Date(t.startDate).toLocaleDateString() : ''} → {t.endDate ? new Date(t.endDate).toLocaleDateString() : ''}</p>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
