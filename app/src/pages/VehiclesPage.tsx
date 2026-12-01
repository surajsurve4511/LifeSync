import { useState } from "react";
import { Car } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useVehicles, useCreateVehicle, useDeleteVehicle } from "@/hooks/api/useVehicles";

export default function VehiclesPage() {
  const [vehicle, setVehicle] = useState({ make: "", model: "", year: "", licensePlate: "" });
  const { data, isLoading } = useVehicles();
  const create = useCreateVehicle(); const del = useDeleteVehicle();
  const vehicles = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center"><Car className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Vehicles</h1><p className="text-sm text-muted-foreground">Manage your vehicles and maintenance</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🚗 Your Vehicles</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-5 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Make (Toyota)..." value={vehicle.make} onChange={e => setVehicle(p=>({...p, make: e.target.value}))} />
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Model (Camry)..." value={vehicle.model} onChange={e => setVehicle(p=>({...p, model: e.target.value}))} />
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Year..." value={vehicle.year} onChange={e => setVehicle(p=>({...p, year: e.target.value}))} />
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="License plate..." value={vehicle.licensePlate} onChange={e => setVehicle(p=>({...p, licensePlate: e.target.value}))} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (vehicle.make.trim()) { create.mutate(vehicle); setVehicle({ make: "", model: "", year: "", licensePlate: "" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : vehicles.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No vehicles — add your cars! 🚗</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{vehicles.map((v: any) => (
            <div key={v.id} className="p-4 rounded-xl bg-muted/30 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-slate-500/20 flex items-center justify-center text-2xl">🚗</div>
              <div className="flex-1"><p className="font-semibold">{v.year} {v.make} {v.model}</p><p className="text-xs text-muted-foreground">{v.licensePlate || 'No plate'}</p></div>
              <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(v.id)}>✕</button>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
