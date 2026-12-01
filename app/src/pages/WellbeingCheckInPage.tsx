import { useState } from "react";
import { Brain, SmilePlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useMentalHealthCheckins } from "@/hooks/api/useHealth";
import { useLogMetric } from "@/hooks/api/useHealth";

export default function WellbeingCheckInPage() {
  const [mood, setMood] = useState(7);
  const [notes, setNotes] = useState("");
  const { data, isLoading } = useMentalHealthCheckins();
  const logMetric = useLogMetric();
  const checkins = (data as any[]) || [];

  const submit = () => {
    logMetric.mutate({ type: "mood", value: mood, unit: "score", notes });
    setMood(7); setNotes("");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center"><Brain className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Wellbeing Check-In</h1><p className="text-sm text-muted-foreground">How are you feeling today?</p></div>
      </div>

      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🧘 Daily Check-In</CardTitle></CardHeader><CardContent>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Mood (1-10): <span className="text-primary font-bold">{mood}</span></label>
            <input type="range" min="1" max="10" value={mood} onChange={e => setMood(Number(e.target.value))} className="w-full mt-2" />
            <div className="flex justify-between text-xs text-muted-foreground"><span>😔 Low</span><span>😊 Great</span></div>
          </div>
          <textarea className="w-full p-3 rounded-xl border border-border/50 bg-muted/30 text-sm resize-none h-20" placeholder="How are you feeling? Any thoughts to share..." value={notes} onChange={e => setNotes(e.target.value)} />
          <button className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium" onClick={submit} disabled={logMetric.isPending}>Submit Check-In</button>
        </div>
      </CardContent></Card>

      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">📊 History</CardTitle></CardHeader><CardContent>
        {isLoading ? <SkeletonLoader className="h-24" /> : checkins.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No check-ins yet — start tracking your wellbeing! 🧘</p> : (
          <div className="space-y-2">{checkins.slice(0, 14).map((c: any, i: number) => (
            <div key={c.id || i} className="flex items-center gap-3 p-2 rounded-xl bg-muted/30">
              <span className="text-lg">{(c.value || c.mood || 5) >= 7 ? '😊' : (c.value || c.mood || 5) >= 4 ? '😐' : '😔'}</span>
              <div className="flex-1"><p className="text-xs text-muted-foreground">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ''}</p></div>
              <Badge variant="secondary" className="text-[10px]">{c.value || c.mood}/10</Badge>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
