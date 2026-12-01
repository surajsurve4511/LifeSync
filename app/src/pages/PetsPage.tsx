import { useState } from "react";
import { Dog } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { usePets, useCreatePet, useDeletePet } from "@/hooks/api/usePets";

export default function PetsPage() {
  const [pet, setPet] = useState({ name: "", species: "dog", breed: "", dateOfBirth: "" });
  const { data, isLoading } = usePets();
  const create = useCreatePet(); const del = useDeletePet();
  const pets = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center"><Dog className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Pets</h1><p className="text-sm text-muted-foreground">Care for your furry family</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🐾 Your Pets</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-5 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Pet name..." value={pet.name} onChange={e => setPet(p=>({...p, name: e.target.value}))} />
          <select className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={pet.species} onChange={e => setPet(p=>({...p, species: e.target.value}))}>
            <option value="dog">Dog</option><option value="cat">Cat</option><option value="bird">Bird</option><option value="fish">Fish</option><option value="other">Other</option>
          </select>
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Breed..." value={pet.breed} onChange={e => setPet(p=>({...p, breed: e.target.value}))} />
          <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={pet.dateOfBirth} onChange={e => setPet(p=>({...p, dateOfBirth: e.target.value}))} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (pet.name.trim()) { create.mutate(pet); setPet({ name: "", species: "dog", breed: "", dateOfBirth: "" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : pets.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No pets added — add your companions! 🐾</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{pets.map((p: any) => (
            <div key={p.id} className="p-4 rounded-xl bg-muted/30 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-2xl">{p.species === 'cat' ? '🐱' : p.species === 'bird' ? '🐦' : p.species === 'fish' ? '🐟' : '🐕'}</div>
              <div className="flex-1"><p className="font-semibold">{p.name}</p><p className="text-xs text-muted-foreground capitalize">{p.breed || p.species} {p.dateOfBirth ? `• Born ${new Date(p.dateOfBirth).toLocaleDateString()}` : ''}</p></div>
              <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(p.id)}>✕</button>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
