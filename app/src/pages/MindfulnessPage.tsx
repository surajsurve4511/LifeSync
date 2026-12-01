import { Brain, Heart, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useMeditationSessions, useLogMeditationSession, useMeditationStats, useAffirmations, useAddAffirmation, useToggleFavoriteAffirmation } from "@/hooks/api/useMindfulness";

export default function MindfulnessPage() {
  const { data: sessions, isLoading } = useMeditationSessions();
  const { data: stats } = useMeditationStats();
  const { data: affirmations } = useAffirmations();
  const logSession = useLogMeditationSession();
  const toggleFav = useToggleFavoriteAffirmation();
  const sessionList = (sessions as any[]) || [];
  const affirmList = (affirmations as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2"><Brain className="w-6 h-6 text-lavender" /> Mindfulness</h1>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="pillar-card-static"><CardContent className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Sessions</p>
          <p className="text-lg font-bold">{(stats as any)?.totalSessions || 0}</p>
        </CardContent></Card>
        <Card className="pillar-card-static"><CardContent className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Total Minutes</p>
          <p className="text-lg font-bold">{(stats as any)?.totalMinutes || 0}</p>
        </CardContent></Card>
        <Card className="pillar-card-static"><CardContent className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Avg Duration</p>
          <p className="text-lg font-bold">{(stats as any)?.avgDuration || 0}m</p>
        </CardContent></Card>
      </div>

      {/* Quick Meditation */}
      <Card className="pillar-card">
        <CardContent className="p-6">
          <div className="bg-gradient-to-br from-lavender-light to-sky-light rounded-2xl p-8 text-center">
            <Brain className="w-12 h-12 mx-auto text-lavender mb-3" />
            <p className="font-medium text-lg">Start a Meditation Session</p>
            <p className="text-sm text-muted-foreground mt-1">Take a moment to breathe and center yourself</p>
            <div className="flex justify-center gap-3 mt-4">
              {[5, 10, 15, 20].map(min => (
                <button key={min} className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                  onClick={() => logSession.mutate({ duration: min, type: 'guided' })}>
                  {min} min
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Affirmations */}
      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg flex items-center gap-2"><Heart className="w-5 h-5 text-primary" /> Affirmations</CardTitle></CardHeader>
        <CardContent>
          {affirmList.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center p-6">No affirmations — add uplifting thoughts! 💭</p>
          ) : (
            <div className="space-y-2">
              {affirmList.map((a: any) => (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                  <p className="text-sm flex-1 italic">"{a.text || a.content}"</p>
                  <button onClick={() => toggleFav.mutate(a.id)}>
                    <Star className={`w-4 h-4 ${a.isFavorite ? "text-amber fill-amber" : "text-muted-foreground"}`} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Sessions */}
      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg">Recent Sessions</CardTitle></CardHeader>
        <CardContent>
          {isLoading ? <SkeletonLoader className="h-24" /> : (
            sessionList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center p-6">No sessions yet — start your mindfulness practice! 🧘</p>
            ) : (
              <div className="space-y-2">
                {sessionList.slice(0, 10).map((s: any) => (
                  <div key={s.id} className="flex items-center gap-3 p-2 rounded-xl bg-muted/30">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{s.type || 'Meditation'}</p>
                      <p className="text-xs text-muted-foreground">{s.date ? new Date(s.date).toLocaleDateString() : ''}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">{s.duration}m</Badge>
                  </div>
                ))}
              </div>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
}
