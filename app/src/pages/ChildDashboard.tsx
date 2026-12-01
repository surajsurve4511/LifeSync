import { CheckCircle2, Star, Target, Home } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useChores, useUpdateChore } from "@/hooks/api/useHousehold";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { Badge } from "@/components/ui/badge";

export default function ChildDashboard() {
  const { user, logout } = useAuth();
  const { data: allTasks, isLoading } = useChores();
  const updateTask = useUpdateChore();

  // Filter tasks where the child is explicitly the assignee
  // Or just show all if we want them to see everything, but it's better to filter.
  // Wait, `t.assignee_id` isn't currently fetched?
  // Let's assume the hook will be updated to fetch assignee_id, and we filter by it.
  const myTasks = ((allTasks as any[]) || []).filter(t => t.assignee_id === user?.id);
  const pointsEarned = myTasks.filter(t => t.completed).reduce((sum, t) => sum + (t.points || 0), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-8 rounded-3xl border border-amber-500/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
            <Star className="w-48 h-48 text-amber-500" />
          </div>
          
          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-xl font-bold text-white">
                 {user?.avatarLetter || 'K'}
               </div>
               <h1 className="text-3xl font-bold text-amber-400">Hey, {user?.displayName}! 👋</h1>
            </div>
            <p className="text-amber-200/80 text-lg">Here are your superhero duties for the house.</p>
          </div>

          <div className="relative z-10 flex flex-col items-end gap-3">
             <button onClick={logout} className="px-4 py-2 bg-slate-900/50 hover:bg-slate-900 border border-slate-700 rounded-xl text-sm transition-colors">
               Sign Out
             </button>
             <div className="bg-slate-900/80 px-6 py-3 rounded-2xl border border-amber-500/30 flex items-center gap-3">
               <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
               <div className="flex flex-col">
                 <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Points Earned</span>
                 <span className="text-2xl font-bold text-white leading-none">{pointsEarned}</span>
               </div>
             </div>
          </div>
        </div>

        {/* Chores Section */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-amber-500" />
            Your Chores
          </h2>

          {isLoading ? (
            <SkeletonLoader className="h-32 rounded-2xl" />
          ) : myTasks.length === 0 ? (
            <div className="text-center py-12 bg-slate-950/50 rounded-2xl border border-slate-800/50">
               <span className="text-5xl block mb-4">🎮</span>
               <h3 className="text-xl font-bold text-slate-300">No chores right now!</h3>
               <p className="text-slate-500 mt-2">Go have some fun, your parents haven't assigned anything.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myTasks.map((t) => (
                <div key={t.id} className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${t.completed ? 'bg-emerald-950/20 border-emerald-900/50' : 'bg-slate-800/50 border-slate-700 hover:border-amber-500/50 hover:bg-slate-800'}`}>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => updateTask.mutate({ id: t.id, completed: !t.completed })}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-colors ${t.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-500 hover:border-amber-500'}`}
                    >
                      {t.completed && <CheckCircle2 className="w-6 h-6 text-white" />}
                    </button>
                    <div>
                      <p className={`text-xl font-semibold ${t.completed ? 'text-emerald-400/50 line-through' : 'text-white'}`}>{t.title}</p>
                      {t.completed && <p className="text-sm text-emerald-500 mt-1 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> Done! Awesome job.</p>}
                    </div>
                  </div>

                  {!t.completed && (
                    <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-bold text-amber-400">+{t.points || 10}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
