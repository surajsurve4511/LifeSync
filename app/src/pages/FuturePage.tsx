import { useState } from "react";
import { Target, Globe, Landmark, Sparkles, CheckCircle2, Circle, TrendingUp, Compass, Flag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useLifeGoals, useCreateLifeGoal, useDeleteLifeGoal, useUpdateLifeGoal,
  useBucketList, useAddBucketItem, useUpdateBucketItem,
  useRetirementPlanning, useUpdateRetirement,
} from "@/hooks/api/useFuture";

const GOAL_CATEGORY_ICONS: Record<string, React.ReactNode> = {
  career: <TrendingUp className="w-4 h-4 text-blue-500" />,
  financial: <Landmark className="w-4 h-4 text-emerald-500" />,
  health: <Target className="w-4 h-4 text-rose-500" />,
  relationship: <Sparkles className="w-4 h-4 text-purple-500" />,
  personal: <Compass className="w-4 h-4 text-amber-500" />,
};

export default function FuturePage() {
  const [activeTab, setActiveTab] = useState("goals");
  const [goal, setGoal] = useState({ title: "", category: "personal", description: "" });
  const [bucketItem, setBucketItem] = useState({ title: "", category: "travel" });

  // Retirement local state for input
  const [rAge, setRAge] = useState("");
  const [rSavings, setRSavings] = useState("");
  const [rTarget, setRTarget] = useState("");
  const [rContrib, setRContrib] = useState("");

  const { data: goals, isLoading: lg } = useLifeGoals();
  const { data: bucketList, isLoading: lb } = useBucketList();
  const { data: retirement, isLoading: lr } = useRetirementPlanning();

  const createGoal = useCreateLifeGoal(); const deleteGoal = useDeleteLifeGoal(); const updateGoal = useUpdateLifeGoal();
  const addBucket = useAddBucketItem(); const updateBucket = useUpdateBucketItem();
  const updateRetire = useUpdateRetirement();

  const goalList = (goals as any[]) || [];
  const bucketItems = (bucketList as any[]) || [];
  const retData = retirement as any;

  // Initialize retirement state on load
  if (retData && !rAge && retData.target_age) {
    setRAge(retData.target_age.toString());
    setRSavings(retData.current_savings?.toString() || "0");
    setRTarget(retData.target_amount?.toString() || "1000000");
    setRContrib(retData.monthly_contribution?.toString() || "0");
  }

  const handleRetirementSave = () => {
    if (retData) {
      updateRetire.mutate({
        id: retData.id,
        target_age: parseInt(rAge),
        current_savings: parseFloat(rSavings),
        target_amount: parseFloat(rTarget),
        monthly_contribution: parseFloat(rContrib)
      });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Target className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">Future Planning</h1>
          <p className="text-sm text-muted-foreground">Dream big, plan together</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-2xl bg-muted/50 p-1 rounded-2xl">
          <TabsTrigger value="goals" className="rounded-xl">Life Goals</TabsTrigger>
          <TabsTrigger value="bucket" className="rounded-xl">Bucket List</TabsTrigger>
          <TabsTrigger value="retirement" className="rounded-xl">Retirement</TabsTrigger>
        </TabsList>

        {/* LIFE GOALS */}
        <TabsContent value="goals" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Flag className="w-5 h-5 text-purple-500" /> Vision Board
              </CardTitle>
              <CardDescription>Major milestones and long-term ambitions.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <input className="flex-1 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-purple-500/50 outline-none" placeholder="E.g., Buy a house, Start a business..." value={goal.title} onChange={e => setGoal(p=>({...p, title: e.target.value}))} onKeyDown={e => e.key === 'Enter' && goal.title.trim() && createGoal.mutate(goal)} />
                <select className="p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-purple-500/50 outline-none" value={goal.category} onChange={e => setGoal(p=>({...p, category: e.target.value}))}>
                  <option value="career">Career</option>
                  <option value="financial">Financial</option>
                  <option value="health">Health</option>
                  <option value="relationship">Relationship</option>
                  <option value="personal">Personal</option>
                </select>
                <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm transition-colors" disabled={createGoal.isPending}
                  onClick={() => { if (goal.title.trim()) { createGoal.mutate(goal); setGoal({ title: "", category: "personal", description: "" }); }}}>Add Goal</button>
              </div>
              
              {lg ? <SkeletonLoader className="h-32" /> : goalList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border/50">No life goals yet. Start dreaming! 🎯</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {goalList.map((g: any) => (
                    <div key={g.id} className="p-5 rounded-2xl bg-muted/20 border border-border/50 hover:bg-muted/40 transition-colors flex flex-col justify-between h-36">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            {GOAL_CATEGORY_ICONS[g.category] || <Compass className="w-4 h-4 text-muted-foreground" />}
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.category}</span>
                          </div>
                          <button className="text-destructive/40 hover:text-destructive transition-colors" onClick={() => deleteGoal.mutate(g.id)}>✕</button>
                        </div>
                        <h4 className="font-bold text-base line-clamp-2">{g.title || g.name}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={g.progress || 0} className="h-2 flex-1" />
                        <span className="text-xs font-medium">{g.progress || 0}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* BUCKET LIST */}
        <TabsContent value="bucket" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-500" /> The Bucket List
              </CardTitle>
              <CardDescription>Adventures and experiences to check off.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <input className="flex-1 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-purple-500/50 outline-none" placeholder="What do you want to do before you die?" value={bucketItem.title} onChange={e => setBucketItem(p=>({...p, title: e.target.value}))}
                  onKeyDown={e => { if (e.key === 'Enter' && bucketItem.title.trim()) { addBucket.mutate(bucketItem); setBucketItem({ title: "", category: "travel" }); }}} />
                <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm transition-colors" disabled={addBucket.isPending}
                  onClick={() => { if (bucketItem.title.trim()) { addBucket.mutate(bucketItem); setBucketItem({ title: "", category: "travel" }); }}}>Add to List</button>
              </div>
              
              {lb ? <SkeletonLoader className="h-32" /> : bucketItems.length === 0 ? <p className="text-sm text-muted-foreground text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border/50">Bucket list empty. Where to first? 🌍</p> : (
                <div className="space-y-3">
                  {bucketItems.map((b: any) => (
                    <div key={b.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${b.completed ? "bg-green-500/5 border-green-500/20" : "bg-muted/20 border-border/50 hover:bg-muted/40"}`}>
                      <button onClick={() => updateBucket.mutate({ id: b.id, completed: !b.completed })}>
                        {b.completed ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <Circle className="w-6 h-6 text-muted-foreground hover:text-purple-500 transition-colors" />}
                      </button>
                      <p className={`text-base flex-1 transition-all ${b.completed ? "line-through text-muted-foreground" : "font-medium"}`}>{b.title || b.item}</p>
                      {b.category && <Badge variant="secondary" className="bg-background">{b.category}</Badge>}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* RETIREMENT */}
        <TabsContent value="retirement" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Landmark className="w-5 h-5 text-emerald-500" /> Retirement Projections
              </CardTitle>
              <CardDescription>Forecast your financial independence.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {lr ? <SkeletonLoader className="h-64" /> : !retData ? (
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-500/10 dark:to-teal-500/10 rounded-3xl p-12 text-center border border-emerald-500/20">
                  <Landmark className="w-16 h-16 mx-auto text-emerald-600 dark:text-emerald-400 mb-4" />
                  <p className="font-bold text-xl mb-2">Start Planning</p>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">You haven't set up a retirement plan yet. Adding one will help you project your savings over time.</p>
                  <button className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors">Initialize Plan</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-semibold mb-4 text-lg">Your Trajectory</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Target Retirement Age</label>
                        <input type="number" className="w-full p-3 rounded-xl border border-border/50 bg-muted/20 font-medium" value={rAge} onChange={e => setRAge(e.target.value)} />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Current Savings ($)</label>
                        <input type="number" className="w-full p-3 rounded-xl border border-border/50 bg-muted/20 font-medium" value={rSavings} onChange={e => setRSavings(e.target.value)} />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Monthly Contribution ($)</label>
                        <input type="number" className="w-full p-3 rounded-xl border border-border/50 bg-muted/20 font-medium" value={rContrib} onChange={e => setRContrib(e.target.value)} />
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Target Nest Egg ($)</label>
                        <input type="number" className="w-full p-3 rounded-xl border border-border/50 bg-muted/20 font-medium" value={rTarget} onChange={e => setRTarget(e.target.value)} />
                      </div>
                      <button className="w-full px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors" onClick={handleRetirementSave}>
                        {updateRetire.isPending ? "Saving..." : "Update Projections"}
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-muted/50 to-muted/20 rounded-3xl p-6 border border-border/50 flex flex-col justify-center items-center text-center">
                    <div className="w-32 h-32 rounded-full border-8 border-emerald-500/20 flex items-center justify-center mb-6">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Goal</p>
                        <p className="text-2xl font-black text-emerald-500">${(parseFloat(rTarget || "0") / 1000).toFixed(0)}k</p>
                      </div>
                    </div>
                    <h4 className="text-lg font-bold mb-2">You are on track!</h4>
                    <p className="text-sm text-muted-foreground">With a current balance of ${Number(rSavings || 0).toLocaleString()} and monthly contributions of ${Number(rContrib || 0).toLocaleString()}, your nest egg is growing.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
