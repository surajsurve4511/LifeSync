import { useState } from "react";
import { Briefcase, TrendingUp, BookOpen, Target, Scale, Rocket, Lightbulb, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useSkills, useAddSkill, useDeleteSkill,
  useLearningItems, useAddLearning, useUpdateLearning,
  useJobApplications, useAddApplication, useUpdateApplication,
} from "@/hooks/api/useCareer";

const SKILL_COLORS: Record<string, string> = {
  beginner: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  intermediate: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  advanced: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  expert: "bg-red-500/10 text-red-500 border-red-500/20"
};

const JOB_STATUS_COLORS: Record<string, string> = {
  applied: "bg-blue-500/10 text-blue-500",
  screening: "bg-yellow-500/10 text-yellow-500",
  interview: "bg-orange-500/10 text-orange-500",
  offer: "bg-green-500/10 text-green-500",
  rejected: "bg-red-500/10 text-red-500"
};

export default function CareerPage() {
  const [activeTab, setActiveTab] = useState("skills");
  const [skill, setSkill] = useState({ name: "", level: "intermediate" });
  const [learning, setLearning] = useState({ title: "", platform: "", url: "" });
  const [job, setJob] = useState({ company: "", title: "", status: "applied" });

  const { data: skills, isLoading: ls } = useSkills();
  const { data: learningItems, isLoading: ll } = useLearningItems();
  const { data: jobs, isLoading: lj } = useJobApplications();

  const addSkill = useAddSkill(); const delSkill = useDeleteSkill();
  const addLearning = useAddLearning(); const updateLearning = useUpdateLearning();
  const addJob = useAddApplication(); const updateJob = useUpdateApplication();

  const skillList = (skills as any[]) || [];
  const learnList = (learningItems as any[]) || [];
  const jobList = (jobs as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Briefcase className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold">Career & Growth</h1>
          <p className="text-sm text-muted-foreground">Advance your professional journey</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-2xl bg-muted/50 p-1 rounded-2xl">
          <TabsTrigger value="skills" className="rounded-xl">Competency Matrix</TabsTrigger>
          <TabsTrigger value="learning" className="rounded-xl">Learning Plan</TabsTrigger>
          <TabsTrigger value="jobs" className="rounded-xl">Job Pipeline</TabsTrigger>
        </TabsList>

        {/* SKILLS */}
        <TabsContent value="skills" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-indigo-500" /> Skills Inventory
              </CardTitle>
              <CardDescription>Track and map your professional proficiencies.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <input className="flex-1 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all" placeholder="E.g., React, Python, Project Management..." value={skill.name} onChange={e => setSkill(p=>({...p, name: e.target.value}))} onKeyDown={e => e.key === 'Enter' && skill.name.trim() && addSkill.mutate(skill)} />
                <select className="p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" value={skill.level} onChange={e => setSkill(p=>({...p, level: e.target.value}))}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
                <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors" disabled={addSkill.isPending}
                  onClick={() => { if (skill.name.trim()) { addSkill.mutate(skill); setSkill({ name: "", level: "intermediate" }); }}}>Add Skill</button>
              </div>
              
              {ls ? <SkeletonLoader className="h-32" /> : skillList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border/50">No skills mapped yet. Add your core competencies above!</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {['beginner', 'intermediate', 'advanced', 'expert'].map((level) => (
                    <div key={level} className="bg-muted/20 rounded-2xl p-4 border border-border/50">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{level}</h3>
                      <div className="space-y-2">
                        {skillList.filter((s: any) => s.level === level).map((s: any) => (
                          <div key={s.id} className={`group flex items-center justify-between p-2.5 rounded-xl border ${SKILL_COLORS[s.level] || SKILL_COLORS.intermediate} bg-background`}>
                            <span className="font-medium text-sm truncate pr-2">{s.name}</span>
                            <button className="text-destructive/40 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => delSkill.mutate(s.id)}>
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* LEARNING */}
        <TabsContent value="learning" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-500" /> Learning Plan
              </CardTitle>
              <CardDescription>Courses, books, and certifications to level up.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <input className="flex-1 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" placeholder="Course or book title..." value={learning.title} onChange={e => setLearning(p=>({...p, title: e.target.value}))} />
                <input className="w-full md:w-1/4 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" placeholder="Platform (e.g., Coursera)..." value={learning.platform} onChange={e => setLearning(p=>({...p, platform: e.target.value}))} />
                <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors" disabled={addLearning.isPending}
                  onClick={() => { if (learning.title.trim()) { addLearning.mutate(learning); setLearning({ title: "", platform: "", url: "" }); }}}>Add Resource</button>
              </div>
              
              {ll ? <SkeletonLoader className="h-32" /> : learnList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border/50">Your learning queue is empty.</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {learnList.map((l: any) => (
                    <div key={l.id} className="p-4 rounded-2xl bg-muted/20 border border-border/50 flex flex-col justify-between">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold text-base">{l.title || l.course}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{l.platform || l.provider}</p>
                        </div>
                        <Badge variant="outline" className="bg-background">{l.progress || 0}%</Badge>
                      </div>
                      <div className="space-y-2">
                        <Progress value={l.progress || 0} className="h-2" />
                        <div className="flex justify-between mt-2">
                          <button className="text-xs text-muted-foreground hover:text-indigo-500 transition-colors" onClick={() => updateLearning.mutate({ id: l.id, progress: Math.max(0, (l.progress || 0) - 10) })}>-10%</button>
                          <button className="text-xs text-muted-foreground hover:text-indigo-500 transition-colors" onClick={() => updateLearning.mutate({ id: l.id, progress: Math.min(100, (l.progress || 0) + 10) })}>+10%</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* JOBS */}
        <TabsContent value="jobs" className="mt-6">
          <Card className="pillar-card border-none shadow-md">
            <CardHeader className="pb-4 border-b border-border/50">
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Rocket className="w-5 h-5 text-indigo-500" /> Job Pipeline
              </CardTitle>
              <CardDescription>Track active applications and interview processes.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3 mb-8">
                <input className="w-full md:w-1/3 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" placeholder="Company..." value={job.company} onChange={e => setJob(p=>({...p, company: e.target.value}))} />
                <input className="flex-1 p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" placeholder="Role/Title..." value={job.title} onChange={e => setJob(p=>({...p, title: e.target.value}))} />
                <select className="p-3 rounded-xl border border-border/50 bg-background text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none" value={job.status} onChange={e => setJob(p=>({...p, status: e.target.value}))}>
                  <option value="applied">Applied</option><option value="screening">Screening</option><option value="interview">Interview</option><option value="offer">Offer</option><option value="rejected">Rejected</option>
                </select>
                <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm transition-colors" disabled={addJob.isPending}
                  onClick={() => { if (job.company.trim()) { addJob.mutate(job); setJob({ company: "", title: "", status: "applied" }); }}}>Add Job</button>
              </div>
              
              {lj ? <SkeletonLoader className="h-32" /> : jobList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-12 bg-muted/20 rounded-2xl border border-dashed border-border/50">No active applications in your pipeline.</p> : (
                <div className="space-y-3">
                  {jobList.map((j: any) => (
                    <div key={j.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-muted/20 border border-border/50 hover:bg-muted/40 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-bold text-base">{j.company}</h4>
                        <p className="text-sm text-muted-foreground">{j.title || j.role}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <select className={`p-2 rounded-xl text-xs font-medium border-0 cursor-pointer ${JOB_STATUS_COLORS[j.status] || JOB_STATUS_COLORS.applied}`}
                          value={j.status} onChange={(e) => updateJob.mutate({ id: j.id, status: e.target.value })}>
                          <option value="applied" className="bg-background text-foreground">Applied</option>
                          <option value="screening" className="bg-background text-foreground">Screening</option>
                          <option value="interview" className="bg-background text-foreground">Interview</option>
                          <option value="offer" className="bg-background text-foreground">Offer</option>
                          <option value="rejected" className="bg-background text-foreground">Rejected</option>
                        </select>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{j.appliedDate ? new Date(j.appliedDate).toLocaleDateString() : 'Recently'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
