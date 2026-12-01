import { useState } from "react";
import { CheckCircle2, Flame, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useHabits, useCreateHabit, useDeleteHabit, useToggleHabitCompletion } from "@/hooks/api/useHabits";

export default function HabitTrackerPage() {
  const [newHabit, setNewHabit] = useState("");
  const { data: habits, isLoading } = useHabits();
  const createHabit = useCreateHabit();
  const deleteHabit = useDeleteHabit();
  const toggleCompletion = useToggleHabitCompletion();
  const habitList = (habits as any[]) || [];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2"><Flame className="w-6 h-6 text-amber" /> Habit Tracker</h1>
      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg">Daily Habits</CardTitle></CardHeader>
        <CardContent>
          {isLoading ? <SkeletonLoader className="h-32" /> : (
            <>
              {habitList.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center p-8">No habits yet — start building better routines! 🔥</p>
              ) : (
                <div className="space-y-2">
                  {habitList.map((h: any) => (
                    <div key={h.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                      <button className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${h.completedToday ? "bg-mint border-mint" : "border-border"}`}
                        onClick={() => toggleCompletion.mutate({ habitId: h.id, date: today })}>
                        {h.completedToday && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </button>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{h.name || h.title}</p>
                        {h.streak !== undefined && <p className="text-xs text-muted-foreground">🔥 {h.streak} day streak</p>}
                      </div>
                      {h.frequency && <Badge variant="secondary" className="text-[10px]">{h.frequency}</Badge>}
                      <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => deleteHabit.mutate(h.id)}>✕</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2 mt-3">
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="New habit..."
                  value={newHabit} onChange={e => setNewHabit(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && newHabit.trim()) { createHabit.mutate({ name: newHabit, frequency: 'daily' }); setNewHabit(""); }}} />
                <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm"
                  onClick={() => { if (newHabit.trim()) { createHabit.mutate({ name: newHabit, frequency: 'daily' }); setNewHabit(""); }}}>Add</button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
