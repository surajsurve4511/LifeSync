import { useState } from "react";
import { Target, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useCoupleGoals, useCreateCoupleGoal, useDeleteCoupleGoal } from "@/hooks/api/useSettings";

export default function CoupleGoalsPage() {
  const [goal, setGoal] = useState({ title: "", description: "", targetDate: "" });
  const { data, isLoading } = useCoupleGoals();
  const create = useCreateCoupleGoal(); const del = useDeleteCoupleGoal();
  const goals = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl gradient-coral flex items-center justify-center"><Target className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Couple Goals</h1><p className="text-sm text-muted-foreground">Achieve your dreams together</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">💑 Your Goals</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-4 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Goal title..." value={goal.title} onChange={e => setGoal(p=>({...p, title: e.target.value}))} />
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Description..." value={goal.description} onChange={e => setGoal(p=>({...p, description: e.target.value}))} />
          <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={goal.targetDate} onChange={e => setGoal(p=>({...p, targetDate: e.target.value}))} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (goal.title.trim()) { create.mutate(goal); setGoal({ title: "", description: "", targetDate: "" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : goals.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No couple goals — set some together! 💑</p> : (
          <div className="space-y-3">{goals.map((g: any) => (
            <div key={g.id} className="p-4 rounded-xl bg-muted/30">
              <div className="flex justify-between mb-2">
                <p className="text-sm font-semibold">{g.title}</p>
                <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(g.id)}>✕</button>
              </div>
              {g.description && <p className="text-xs text-muted-foreground">{g.description}</p>}
              {g.progress != null && <Progress value={g.progress} className="h-2 mt-2" />}
              {g.targetDate && <p className="text-xs text-muted-foreground mt-1">Target: {new Date(g.targetDate).toLocaleDateString()}</p>}
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
