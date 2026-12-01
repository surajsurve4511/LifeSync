import { useState } from "react";
import { Activity, Pill, Calendar, HeartPulse, Apple, Stethoscope, BookOpen, ShieldCheck, Dna } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useHealthMetrics, useAddHealthMetric,
  useMedications, useAddMedication,
  useAppointments, useAddAppointment,
  useWorkoutLogs, useAddWorkoutLog,
  useHomeRemedies, useAddHomeRemedy,
  usePreventativeScreenings, useAddScreening,
  useMedicalHistoryTree, useAddMedicalHistory
} from "@/hooks/api/useHealthHub";

export default function HealthPage() {
  const [activeTab, setActiveTab] = useState("vitality");

  const [screening, setScreening] = useState({ person_name: "", screening_type: "", last_done: "" });
  const [tree, setTree] = useState({ relative_relation: "", condition: "", age_of_onset: 0 });

  const { data: screenings, isLoading: ls } = usePreventativeScreenings();
  const { data: historyTree, isLoading: lht } = useMedicalHistoryTree();

  const addScreening = useAddScreening();
  const addTree = useAddMedicalHistory();

  const screenList = (screenings as any[]) || [];
  const treeList = (historyTree as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Health Hub</h1>
            <p className="text-sm text-muted-foreground">Vitality, preventative care, and genetic history.</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-4 h-auto overflow-hidden">
          <TabsTrigger value="vitality" className="py-3 text-xs sm:text-sm"><Activity className="w-4 h-4 mr-2 hidden sm:block" />Vitality</TabsTrigger>
          <TabsTrigger value="preventative" className="py-3 text-xs sm:text-sm"><ShieldCheck className="w-4 h-4 mr-2 hidden sm:block" />Preventative</TabsTrigger>
          <TabsTrigger value="genetics" className="py-3 text-xs sm:text-sm"><Dna className="w-4 h-4 mr-2 hidden sm:block" />Genetics</TabsTrigger>
          <TabsTrigger value="pharmacy" className="py-3 text-xs sm:text-sm"><Pill className="w-4 h-4 mr-2 hidden sm:block" />Pharmacy</TabsTrigger>
        </TabsList>

        {/* --- PREVENTATIVE SCREENINGS --- */}
        <TabsContent value="preventative" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-teal-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <ShieldCheck className="w-5 h-5 text-teal-500" />
              <h3 className="font-display font-semibold">Preventative Screening Passport</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Person" 
                  value={screening.person_name} onChange={e => setScreening(p=>({...p, person_name: e.target.value}))} />
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Screening (e.g. Mammogram, Dental)" 
                  value={screening.screening_type} onChange={e => setScreening(p=>({...p, screening_type: e.target.value}))} />
                <input type="date" className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" 
                  value={screening.last_done} onChange={e => setScreening(p=>({...p, last_done: e.target.value}))} />
                <button className="px-6 py-2 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition" 
                  onClick={() => { if (screening.screening_type.trim()) { addScreening.mutate(screening); setScreening({ person_name: "", screening_type: "", last_done: "" }); }}}>Log Screening</button>
              </div>

              {ls ? <SkeletonLoader className="h-40" /> : (
                <div className="space-y-3">
                  {screenList.length === 0 ? <p className="text-sm text-muted-foreground p-4 text-center">No screenings logged.</p> :
                    screenList.map(s => (
                      <div key={s.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex justify-between items-center">
                        <div>
                           <h4 className="font-semibold font-display text-base">{s.screening_type}</h4>
                           <p className="text-xs text-muted-foreground">{s.person_name}</p>
                        </div>
                        <Badge variant="outline" className="text-teal-600 border-teal-500/30">Last Done: {new Date(s.last_done).toLocaleDateString()}</Badge>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- GENETICS --- */}
        <TabsContent value="genetics" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Dna className="w-48 h-48 text-indigo-500" /></div>
            <div className="bg-gradient-to-r from-indigo-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Dna className="w-5 h-5 text-indigo-500" />
              <h3 className="font-display font-semibold">Family Medical History Tree</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Relative (e.g. Mat. Grandpa)" 
                  value={tree.relative_relation} onChange={e => setTree(p=>({...p, relative_relation: e.target.value}))} />
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Condition (e.g. Heart Disease)" 
                  value={tree.condition} onChange={e => setTree(p=>({...p, condition: e.target.value}))} />
                <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition" 
                  onClick={() => { if (tree.condition.trim()) { addTree.mutate(tree); setTree({ relative_relation: "", condition: "", age_of_onset: 0 }); }}}>Map Gene</button>
              </div>

              {lht ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {treeList.length === 0 ? <p className="text-sm text-muted-foreground p-4 col-span-3 text-center">No genetic history mapped.</p> :
                    treeList.map(t => (
                      <div key={t.id} className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/50 shadow-sm">
                         <h4 className="font-bold text-indigo-900 dark:text-indigo-100">{t.condition}</h4>
                         <p className="text-sm text-indigo-700 dark:text-indigo-300">Affects: {t.relative_relation}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vitality" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-red-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Activity className="w-5 h-5 text-red-500" />
              <h3 className="font-display font-semibold">Vitality & Vitals</h3>
            </div>
            <CardContent className="p-8 text-center text-muted-foreground">
               <HeartPulse className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p>Your daily vitals and health metrics will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pharmacy" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-teal-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Pill className="w-5 h-5 text-teal-500" />
              <h3 className="font-display font-semibold">Pharmacy</h3>
            </div>
            <CardContent className="p-8 text-center text-muted-foreground">
               <Pill className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p>Your active medications and prescriptions will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
