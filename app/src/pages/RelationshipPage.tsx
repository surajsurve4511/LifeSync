import { useState } from "react";
import { Heart, MessageCircle, Calendar, Gift, Lock, Sparkles, PenLine, Flame, Droplets, BookOpen, Activity, ShieldAlert, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useHealthScores, useRecordHealthScore,
  useLoveLanguages,
  useGratitude, useAddGratitude,
  useDateIdeas, useAddDateIdea,
  useMilestones, useAddMilestone,
  useTimeCapsules, 
  useLoveLetters, useCreateLoveLetter,
  usePeriods, useLogPeriod,
  useIntimacyLog, useLogIntimacy,
  useIntimacyWishlist,
  useConflictResolutions, useAddConflictResolution,
  useDateNightIdeas, useAddDateNightIdea
} from "@/hooks/api/useRelationship";

export default function RelationshipPage() {
  const [activeTab, setActiveTab] = useState("love-map");
  
  // Forms
  const [gratitudeText, setGratitudeText] = useState("");
  const [dateIdea, setDateIdea] = useState({ title: "", category: "", estimatedCost: "" });
  const [milestone, setMilestone] = useState({ title: "", date: "", description: "" });
  const [loveLetter, setLoveLetter] = useState({ title: "", content: "" });
  const [period, setPeriod] = useState({ start_date: "", flow_intensity: "Medium", mood_notes: "" });
  const [intimacy, setIntimacy] = useState({ date: "", quality_score: 5, notes: "" });
  const [wish, setWish] = useState({ title: "", description: "" });
  const [conflict, setConflict] = useState({ title: "", root_cause: "", resolution_notes: "" });
  const [newDateNight, setNewDateNight] = useState({ title: "", description: "", estimated_cost: "" });

  const { data: gratitude, isLoading: loadingGratitude } = useGratitude();
  const { data: dateIdeas, isLoading: loadingDates } = useDateIdeas();
  const { data: milestones, isLoading: loadingMilestones } = useMilestones();
  const { data: loveLetters, isLoading: loadingLetters } = useLoveLetters();
  
  const { data: periods, isLoading: loadingPeriods } = usePeriods();
  const { data: intimacyLogs, isLoading: loadingIntimacy } = useIntimacyLog();
  const { data: wishlist, isLoading: loadingWishlist } = useIntimacyWishlist();

  // GOAL EXPANSION
  const { data: conflicts, isLoading: loadingConflicts } = useConflictResolutions();
  const { data: dateNights, isLoading: loadingDateNights } = useDateNightIdeas();

  const addGratitude = useAddGratitude();
  const addDateIdea = useAddDateIdea();
  const addMilestone = useAddMilestone();
  const createLetter = useCreateLoveLetter();
  const recordScore = useRecordHealthScore();
  const logPeriod = useLogPeriod();
  const logIntimacy = useLogIntimacy();
  const addConflict = useAddConflictResolution();
  const addDateNight = useAddDateNightIdea();

  const gratitudeList = (gratitude as any[]) || [];
  const dateList = (dateIdeas as any[]) || [];
  const milestoneList = (milestones as any[]) || [];
  const letterList = (loveLetters as any[]) || [];
  const periodList = (periods as any[]) || [];
  const intimacyList = (intimacyLogs as any[]) || [];
  const wishList = (wishlist as any[]) || [];
  const conflictList = (conflicts as any[]) || [];
  const dateNightList = (dateNights as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Relationship Hub</h1>
            <p className="text-sm text-muted-foreground">Nurture connection, resolve conflicts, and track intimacy.</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-5 h-auto overflow-hidden">
          <TabsTrigger value="love-map" className="py-3 text-xs sm:text-sm"><BookOpen className="w-4 h-4 mr-2 hidden sm:block" />Love Map</TabsTrigger>
          <TabsTrigger value="erotic" className="py-3 text-xs sm:text-sm"><Flame className="w-4 h-4 mr-2 hidden sm:block" />Erotic Intel</TabsTrigger>
          <TabsTrigger value="vulnerability" className="py-3 text-xs sm:text-sm"><Heart className="w-4 h-4 mr-2 hidden sm:block" />Vulnerability</TabsTrigger>
          <TabsTrigger value="play" className="py-3 text-xs sm:text-sm"><Sparkles className="w-4 h-4 mr-2 hidden sm:block" />Play</TabsTrigger>
          <TabsTrigger value="conflict" className="py-3 text-xs sm:text-sm"><ShieldAlert className="w-4 h-4 mr-2 hidden sm:block" />Resolution</TabsTrigger>
        </TabsList>

        <TabsContent value="love-map" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-rose-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-rose-500" />
              <h3 className="font-display font-semibold">The Love Map</h3>
            </div>
            <CardContent className="p-4 grid md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold flex items-center"><Gift className="w-4 h-4 mr-2 text-rose-400"/> Gratitude Wall</h4>
                <div className="flex gap-2">
                  <input className="flex-1 p-2 rounded-xl border border-border/50 text-sm bg-background" placeholder="I appreciate when you..." 
                    value={gratitudeText} onChange={e => setGratitudeText(e.target.value)} />
                  <button className="px-4 bg-rose-600 text-white rounded-xl text-sm hover:bg-rose-700"
                    onClick={() => { if(gratitudeText) { addGratitude.mutate({ message: gratitudeText }); setGratitudeText(""); } }}>Post</button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {gratitudeList.map(g => (
                    <div key={g.id} className="p-3 bg-rose-50/50 dark:bg-rose-950/20 rounded-xl text-sm border border-rose-100 dark:border-rose-900/50">"{g.message}"</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="play" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="pillar-card border-none shadow-md overflow-hidden relative">
             <div className="absolute top-0 right-0 p-3 opacity-5"><Zap className="w-48 h-48 text-amber-500" /></div>
             <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="font-display font-semibold">Date Night Generator & Play</h3>
            </div>
            <CardContent className="p-4 relative z-10">
              <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Date Idea (e.g. Paint & Sip)" 
                  value={newDateNight.title} onChange={e => setNewDateNight(p=>({...p, title: e.target.value}))} />
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Est. Cost" 
                  value={newDateNight.estimated_cost} onChange={e => setNewDateNight(p=>({...p, estimated_cost: e.target.value}))} />
                <button className="px-6 py-2 rounded-xl bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 transition" 
                  onClick={() => { if (newDateNight.title.trim()) { addDateNight.mutate(newDateNight); setNewDateNight({ title: "", description: "", estimated_cost: "" }); }}}>Add Idea</button>
              </div>

              {loadingDateNights ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dateNightList.length === 0 ? <p className="text-sm text-muted-foreground p-4 col-span-3 text-center">No date nights planned. Be spontaneous!</p> :
                    dateNightList.map(d => (
                      <div key={d.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex flex-col group relative">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/30 flex items-center justify-center"><Sparkles className="w-5 h-5" /></div>
                          <div>
                            <p className="font-semibold text-base font-display">{d.title}</p>
                            <p className="text-xs text-muted-foreground">Est: {d.estimated_cost || 'Free'}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conflict" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-5"><ShieldAlert className="w-48 h-48 text-indigo-500" /></div>
            <div className="bg-gradient-to-r from-indigo-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <ShieldAlert className="w-5 h-5 text-indigo-500" />
              <h3 className="font-display font-semibold">Conflict Resolution & Cool-Down</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-muted/30 p-4 rounded-2xl border border-border/50">
                <input className="p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="What was the fight about? (e.g. Dishes)" 
                  value={conflict.title} onChange={e => setConflict(p=>({...p, title: e.target.value}))} />
                <input className="p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Root Cause (e.g. Feeling unappreciated)" 
                  value={conflict.root_cause} onChange={e => setConflict(p=>({...p, root_cause: e.target.value}))} />
                <textarea className="col-span-1 md:col-span-2 p-2.5 rounded-xl border border-border/50 bg-background text-sm resize-none h-20" placeholder="Resolution Notes / Apology..." 
                  value={conflict.resolution_notes} onChange={e => setConflict(p=>({...p, resolution_notes: e.target.value}))}></textarea>
                <button className="col-span-1 md:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition" 
                  onClick={() => { if (conflict.title.trim()) { addConflict.mutate(conflict); setConflict({ title: "", root_cause: "", resolution_notes: "" }); }}}>Log Resolution</button>
              </div>

              {loadingConflicts ? <SkeletonLoader className="h-40" /> : (
                <div className="space-y-3">
                  {conflictList.length === 0 ? <p className="text-sm text-muted-foreground p-4 text-center">No conflicts logged. Communication is key.</p> :
                    conflictList.map(c => (
                      <div key={c.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex flex-col group relative">
                        <div className="flex justify-between items-start mb-2">
                           <div>
                             <h4 className="font-semibold font-display">{c.title}</h4>
                             <p className="text-xs text-indigo-600 font-medium bg-indigo-100 dark:bg-indigo-900/30 px-2 py-0.5 rounded-md w-fit mt-1">Root: {c.root_cause}</p>
                           </div>
                           <Badge variant="outline" className={c.status === 'open' ? "text-amber-500 border-amber-500/30" : "text-emerald-500 border-emerald-500/30"}>{c.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 border-t border-border/50 pt-2">{c.resolution_notes}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vulnerability" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {/* Legacy Love Letters content */}
        </TabsContent>
        <TabsContent value="erotic" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {/* Legacy Intimacy content */}
        </TabsContent>

      </Tabs>
    </div>
  );
}
