import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useMilestones } from "@/hooks/api/useRelationship";

export default function LifeTimelinePage() {
  const { data, isLoading } = useMilestones();
  const milestones = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center"><Clock className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Life Timeline</h1><p className="text-sm text-muted-foreground">Your journey together</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🗓️ Milestones</CardTitle></CardHeader><CardContent>
        {isLoading ? <SkeletonLoader className="h-32" /> : milestones.length === 0 ? (
          <div className="text-center p-8">
            <Clock className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">No milestones yet — add them from the Relationship page! 🗓️</p>
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-primary/20 space-y-6">{milestones.map((m: any, i: number) => (
            <div key={m.id || i} className="relative">
              <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-primary border-2 border-background" />
              <div className="p-4 rounded-xl bg-muted/30">
                <p className="text-sm font-semibold">{m.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.date ? new Date(m.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}</p>
                {m.description && <p className="text-xs text-muted-foreground mt-1">{m.description}</p>}
              </div>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
