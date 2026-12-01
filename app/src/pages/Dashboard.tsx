import { Heart, Home, DollarSign, Activity, Briefcase, Target, Users, Baby, Sparkles, AlertTriangle, TrendingUp, Calendar, CheckCircle2, CloudSun, Wrench, MapPin, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { LifeStageHeader } from "@/components/shared/LifeStageHeader";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import { useAuth } from "@/lib/auth";
import { useMorningBrief, useLifeBalance, useDashboardPriorities, useDashboardAlerts, useUpcomingMilestones } from "@/hooks/api/useDashboard";
import { useAccountsSummary, useDebts } from "@/hooks/api/useFinances";
import { useChores } from "@/hooks/api/useHousehold";
import { useHealthScores } from "@/hooks/api/useRelationship";

function getGreeting(name: string) {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return `${timeGreeting}, ${name}! 💛`;
}

const quickActions = [
  { title: "Relationship", icon: Heart, color: "gradient-coral", to: "/relationship" },
  { title: "Household", icon: Home, color: "gradient-sky", to: "/household" },
  { title: "Finances", icon: DollarSign, color: "bg-mint", to: "/finances" },
  { title: "Family", icon: Baby, color: "bg-amber", to: "/family" },
  { title: "Health", icon: Activity, color: "bg-lavender", to: "/health" },
  { title: "Career", icon: Briefcase, color: "bg-sky", to: "/career" },
  { title: "Future", icon: Target, color: "gradient-coral", to: "/future" },
  { title: "Social", icon: Users, color: "bg-mint", to: "/social" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const greeting = getGreeting(user?.displayName || 'there');
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  // API hooks — gracefully degrade to empty states
  const { data: morningBrief, isLoading: briefLoading } = useMorningBrief();
  const { data: lifeBalance, isLoading: balanceLoading } = useLifeBalance();
  const { data: priorities, isLoading: prioritiesLoading } = useDashboardPriorities();
  const { data: alerts } = useDashboardAlerts();
  const { data: milestones } = useUpcomingMilestones();
  const { data: accountsSummary } = useAccountsSummary();
  const { data: debts } = useDebts();
  const { data: tasks } = useChores();
  const { data: healthScores } = useHealthScores();

  // Build radar data from API
  const balance = lifeBalance || { relationship: 0, household: 0, finances: 0, future: 0, family: 0, health: 0, career: 0, social: 0 };
  const radarData = [
    { pillar: "Relationship", score: balance.relationship || 0 },
    { pillar: "Household", score: balance.household || 0 },
    { pillar: "Financial", score: balance.finances || 0 },
    { pillar: "Family", score: balance.family || 0 },
    { pillar: "Health", score: balance.health || 0 },
    { pillar: "Career", score: balance.career || 0 },
    { pillar: "Future", score: balance.future || 0 },
    { pillar: "Social", score: balance.social || 0 },
  ];
  const avgScore = Math.round(radarData.reduce((s, r) => s + r.score, 0) / 8);

  const latestRelScore = Array.isArray(healthScores) && healthScores.length > 0 ? healthScores[0]?.overallScore || 0 : 0;
  const pendingTasks = Array.isArray(tasks) ? tasks.filter((t: any) => !t.completed).length : 0;
  
  const totalAssets = Array.isArray(accountsSummary) ? accountsSummary.reduce((acc, a) => acc + Number(a.balance || 0), 0) : 0;
  const totalDebts = Array.isArray(debts) ? debts.reduce((acc, d) => acc + Number(d.amount || 0), 0) : 0;
  const netWorth = totalAssets - totalDebts;
  
  const urgentAlerts = (alerts || []).filter((a: any) => a.type === 'urgent' || a.type === 'warning').slice(0, 1);

  // Build brief highlights from API data
  const briefHighlights = morningBrief
    ? [
        `${morningBrief.pendingTasks} task${morningBrief.pendingTasks !== 1 ? 's' : ''} pending today`,
        `${morningBrief.todaysEvents} event${morningBrief.todaysEvents !== 1 ? 's' : ''} scheduled`,
        ...(morningBrief.goals || []).slice(0, 2).map((g: any) => `🎯 ${g.title}`),
      ]
    : ['Loading your day...'];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Life Stage + Morning Brief */}
      <div className="flex items-center gap-3 mb-2">
        <LifeStageHeader />
      </div>

      <Card className="pillar-card overflow-hidden">
        <div className="gradient-coral p-6 text-primary-foreground">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold">{greeting}</h1>
              <p className="text-sm opacity-90 mt-1">{today}</p>
              <p className="text-sm opacity-80 mt-2">
                {briefLoading ? 'Preparing your daily brief...' : morningBrief?.greeting || 'Welcome back!'}
              </p>
            </div>
            <Sparkles className="w-8 h-8 opacity-60" />
          </div>
        </div>
        <CardContent className="p-4">
          {briefLoading ? (
            <SkeletonLoader className="h-20" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {briefHighlights.map((h, i) => (
                <div key={i} className="text-sm p-2.5 rounded-xl bg-muted/50">{h}</div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Life Alert Banner */}
      {urgentAlerts.map((alert: any, i: number) => (
        <div key={i} className={`flex items-center gap-3 p-4 rounded-2xl border-2 ${alert.type === "urgent" ? "border-destructive/30 bg-destructive/5" : "border-amber/30 bg-amber-light"}`}>
          <AlertTriangle className={`w-5 h-5 shrink-0 ${alert.type === "urgent" ? "text-destructive" : "text-amber"}`} />
          <div className="flex-1">
            <p className="text-sm font-medium">{alert.message}</p>
            <p className="text-xs text-muted-foreground">{alert.pillar}</p>
          </div>
          <Badge variant="outline" className="text-[10px]">View</Badge>
        </div>
      ))}

      {/* Life Balance Wheel + Today's Moment + Finance Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Life Balance Wheel */}
        <Card className="pillar-card md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" /> Life Balance Wheel
            </CardTitle>
          </CardHeader>
          <CardContent>
            {balanceLoading ? (
              <SkeletonLoader className="h-[220px]" />
            ) : (
              <>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="pillar" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Score" dataKey="score" stroke="hsl(var(--coral))" fill="hsl(var(--coral))" fillOpacity={0.2} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
                <p className="text-center text-xs text-muted-foreground mt-1">
                  Overall Life Balance: <span className="font-bold text-foreground">{avgScore}/100</span>
                </p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Today's Moment + Milestones */}
        <Card className="pillar-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" /> Today's Moment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-coral-light to-rose-light rounded-2xl p-5 text-center">
              <span className="text-3xl block mb-3">💝</span>
              <p className="text-sm font-medium leading-relaxed">
                Take 5 minutes today to share one thing you appreciate about each other
              </p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Badge variant="secondary" className="rounded-full text-[10px]">Connection</Badge>
                <Badge variant="secondary" className="rounded-full text-[10px]">⏱ 5 min</Badge>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">UPCOMING MILESTONES</p>
              {(milestones || []).length > 0 ? (
                (milestones || []).slice(0, 3).map((m: any, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-sm p-2 rounded-xl bg-muted/30">
                    <span>{m.icon || '📅'}</span>
                    <span className="flex-1 font-medium">{m.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {m.date ? `${Math.max(0, Math.ceil((new Date(m.date).getTime() - Date.now()) / 86400000))}d` : ''}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-muted-foreground p-2">No upcoming milestones — <Link to="/relationship" className="text-primary underline">add one</Link></p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Finance Snapshot */}
        <Card className="pillar-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-mint" /> Financial Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold font-display">
              {netWorth !== 0 ? `$${netWorth.toLocaleString()}` : '$0'}
            </p>
            <p className="text-xs text-muted-foreground mb-2">Net Worth</p>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="p-3 rounded-xl bg-mint-light/50">
                <p className="text-xs text-muted-foreground">Assets</p>
                <p className="text-sm font-semibold text-mint">${netWorth.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-xl bg-destructive/5">
                <p className="text-xs text-muted-foreground">Debts</p>
                <p className="text-sm font-semibold text-destructive">$0</p>
              </div>
            </div>
            <Link to="/finances" className="block text-center text-xs text-primary mt-3 hover:underline">
              View Full Financial Dashboard →
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Row: Relationship Pulse + Priorities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="pillar-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" /> Relationship Pulse
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-4">
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
                  <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--coral))" strokeWidth="10"
                    strokeDasharray={`${latestRelScore * 3.14} 314`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold font-display">{latestRelScore}</span>
                  <span className="text-[10px] text-muted-foreground">/ 100</span>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {latestRelScore >= 80 ? '💕 Your connection is strong!' :
               latestRelScore >= 50 ? '💛 Good, keep nurturing your bond!' :
               latestRelScore > 0 ? '🌱 Focus on quality time together' :
               '💜 Record your first relationship check-in'}
            </p>
            <Link to="/relationship" className="block text-center text-xs text-primary mt-2 hover:underline">
              View Relationship Dashboard →
            </Link>
          </CardContent>
        </Card>

        <Card className="pillar-card">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" /> Today's Priorities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {prioritiesLoading ? (
              <SkeletonLoader className="h-32" />
            ) : (
              <>
                {(priorities?.tasks || []).length === 0 && (priorities?.bills || []).length === 0 ? (
                  <p className="text-sm text-muted-foreground p-4 text-center">✨ No urgent priorities — enjoy your day!</p>
                ) : (
                  <>
                    {(priorities?.tasks || []).map((p: any, i: number) => (
                      <div key={`task-${i}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-colors">
                        <AlertTriangle className="w-4 h-4 text-amber shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{p.title}</p>
                          <p className="text-[10px] text-muted-foreground">Household</p>
                        </div>
                      </div>
                    ))}
                    {(priorities?.bills || []).map((b: any, i: number) => (
                      <div key={`bill-${i}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-colors">
                        <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{b.name} — ${Number(b.amount || 0).toFixed(0)}</p>
                          <p className="text-[10px] text-muted-foreground">Finance</p>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="pillar-card">
        <CardHeader className="pb-2">
          <CardTitle className="font-display text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {quickActions.map((a) => (
              <Link key={a.title} to={a.to} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-muted/50 transition-all hover:-translate-y-0.5">
                <div className={`w-12 h-12 rounded-2xl ${a.color} flex items-center justify-center`}>
                  <a.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-[11px] font-medium text-center">{a.title}</span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Mini Widgets Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MiniWidget icon={Home} title="Tasks Due" value={`${pendingTasks} pending`} color="sky" />
        <MiniWidget icon={Activity} title="Health Score" value={balance.health ? `${balance.health}/100` : 'Not tracked'} color="lavender" />
        <MiniWidget icon={DollarSign} title="Financial Health" value={balance.finances ? `${balance.finances}/100` : 'Set up'} color="mint" />
        <MiniWidget icon={Heart} title="Relationship" value={latestRelScore > 0 ? `${latestRelScore}/100 ❤️` : 'Check in'} color="coral" />
      </div>
    </div>
  );
}

function MiniWidget({ icon: Icon, title, value, color }: { icon: React.ElementType; title: string; value: string; color: string }) {
  return (
    <Card className="pillar-card">
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl bg-${color}-light flex items-center justify-center`}>
          <Icon className={`w-5 h-5 text-${color}`} />
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground">{title}</p>
          <p className="text-sm font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
