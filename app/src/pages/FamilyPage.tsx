import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Baby, Heart, GraduationCap, Stethoscope, Users, User, ArrowRight, Dog, Bone, Syringe,
  Activity, CalendarHeart, Flame, Map, BookHeart, PartyPopper, Utensils, Network, Key, Star
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useChildren, useAddChild, useDeleteChild,
  usePregnancyTracking,
  useFertilityTracking, useLogFertility,
  useEldercareContacts, useAddEldercareContact, useDeleteEldercareContact,
  useFamilyTraditions, useAddFamilyTradition, useDeleteFamilyTradition,
  useTrustedNetwork, useAddTrustedNetwork, useDeleteTrustedNetwork,
  useChildMilestones, useAddChildMilestone
} from "@/hooks/api/useFamily";
import { usePets, useCreatePet, useDeletePet } from "@/hooks/api/usePets";

export default function FamilyPage() {
  const [activeTab, setActiveTab] = useState("descendants");

  // Forms
  const [child, setChild] = useState({ name: "", dateOfBirth: "", school: "" });
  const [milestone, setMilestone] = useState({ child_name: "", milestone_title: "", date: "" });
  const [network, setNetwork] = useState({ name: "", role: "", phone: "" });

  const { data: children, isLoading: lc } = useChildren();
  const { data: trustedNetwork, isLoading: ltn } = useTrustedNetwork();
  const { data: milestones, isLoading: lm } = useChildMilestones();

  const addChild = useAddChild(); 
  const addTrustedNetwork = useAddTrustedNetwork();
  const addChildMilestone = useAddChildMilestone();

  const childList = (children as any[]) || [];
  const networkList = (trustedNetwork as any[]) || [];
  const milestoneList = (milestones as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Family Command Center</h1>
            <p className="text-sm text-muted-foreground">Manage your lineage, milestones, and your trusted village.</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-5 h-auto overflow-hidden">
          <TabsTrigger value="descendants" className="py-3 text-xs sm:text-sm"><Baby className="w-4 h-4 mr-2 hidden sm:block" />Descendants</TabsTrigger>
          <TabsTrigger value="village" className="py-3 text-xs sm:text-sm"><Network className="w-4 h-4 mr-2 hidden sm:block" />The Village</TabsTrigger>
          <TabsTrigger value="pack" className="py-3 text-xs sm:text-sm"><Dog className="w-4 h-4 mr-2 hidden sm:block" />The Pack</TabsTrigger>
          <TabsTrigger value="lineage" className="py-3 text-xs sm:text-sm"><Heart className="w-4 h-4 mr-2 hidden sm:block" />Lineage</TabsTrigger>
          <TabsTrigger value="ancestry" className="py-3 text-xs sm:text-sm"><Users className="w-4 h-4 mr-2 hidden sm:block" />Ancestry</TabsTrigger>
        </TabsList>

        {/* ── 1. DESCENDANTS (Children & Milestones) ── */}
        <TabsContent value="descendants" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="pillar-card border-none shadow-md overflow-hidden relative">
              <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2">
                <Baby className="w-5 h-5 text-amber-500" />
                <h3 className="font-display font-semibold">The Descendants</h3>
              </div>
              <CardContent className="p-4">
                {/* Legacy Children content block, highly simplified for space */}
                {lc ? <SkeletonLoader className="h-40" /> : (
                  <div className="grid grid-cols-1 gap-4">
                    {childList.map(c => (
                      <div key={c.id} className="p-4 rounded-2xl bg-background border border-border/50 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex justify-center items-center font-bold">{c.name[0]}</div>
                           <p className="font-semibold">{c.name}</p>
                         </div>
                         <Link to="/child-dashboard" className="text-xs text-amber-600 font-medium">Hub ➔</Link>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="pillar-card border-none shadow-md overflow-hidden relative">
              <div className="bg-gradient-to-r from-orange-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2">
                <Star className="w-5 h-5 text-orange-500" />
                <h3 className="font-display font-semibold">Growth & Milestones</h3>
              </div>
              <CardContent className="p-4">
                 <div className="flex flex-col gap-2 mb-4 bg-muted/30 p-3 rounded-2xl border border-border/50">
                  <div className="flex gap-2">
                    <input className="flex-1 p-2 rounded-xl border border-border/50 text-sm" placeholder="Child" 
                      value={milestone.child_name} onChange={e => setMilestone(p=>({...p, child_name: e.target.value}))} />
                    <input type="date" className="flex-1 p-2 rounded-xl border border-border/50 text-sm" 
                      value={milestone.date} onChange={e => setMilestone(p=>({...p, date: e.target.value}))} />
                  </div>
                  <div className="flex gap-2">
                    <input className="flex-[2] p-2 rounded-xl border border-border/50 text-sm" placeholder="Milestone (e.g. First Steps)" 
                      value={milestone.milestone_title} onChange={e => setMilestone(p=>({...p, milestone_title: e.target.value}))} />
                    <button className="flex-1 bg-orange-600 text-white rounded-xl text-sm font-medium hover:bg-orange-700" 
                      onClick={() => { if(milestone.milestone_title){ addChildMilestone.mutate(milestone); setMilestone({child_name:"", milestone_title:"", date:""})}}}>Log</button>
                  </div>
                </div>
                {lm ? <SkeletonLoader className="h-40" /> : (
                  <div className="space-y-2">
                    {milestoneList.map(m => (
                      <div key={m.id} className="p-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 text-sm border border-orange-100 flex justify-between">
                         <span className="font-medium text-orange-900 dark:text-orange-100">{m.milestone_title} <span className="text-muted-foreground ml-2">({m.child_name})</span></span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ── 2. THE VILLAGE (Trusted Network) ── */}
        <TabsContent value="village" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Network className="w-48 h-48 text-emerald-500" /></div>
            <div className="bg-gradient-to-r from-emerald-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Network className="w-5 h-5 text-emerald-500" />
              <h3 className="font-display font-semibold">The Village (Trusted Network)</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Name" 
                  value={network.name} onChange={e => setNetwork(p=>({...p, name: e.target.value}))} />
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Role (e.g. Babysitter, Neighbor)" 
                  value={network.role} onChange={e => setNetwork(p=>({...p, role: e.target.value}))} />
                <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Phone" 
                  value={network.phone} onChange={e => setNetwork(p=>({...p, phone: e.target.value}))} />
                <button className="px-6 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition" 
                  onClick={() => { if (network.name.trim()) { addTrustedNetwork.mutate(network); setNetwork({ name: "", role: "", phone: "" }); }}}>Add Villager</button>
              </div>

              {ltn ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {networkList.length === 0 ? <p className="text-sm text-muted-foreground p-4 col-span-3 text-center">It takes a village. Add your trusted network here.</p> :
                    networkList.map(n => (
                      <div key={n.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex items-center justify-between">
                         <div>
                           <h4 className="font-semibold font-display text-base">{n.name}</h4>
                           <p className="text-xs text-muted-foreground">{n.role} • {n.phone}</p>
                         </div>
                         {n.has_spare_key && <Key className="w-4 h-4 text-emerald-500" />}
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pack" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-orange-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Dog className="w-5 h-5 text-orange-500" />
              <h3 className="font-display font-semibold">The Pack (Pets)</h3>
            </div>
            <CardContent className="p-8 text-center text-muted-foreground">
               <Bone className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p>Your furry family members will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="lineage" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-red-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Heart className="w-5 h-5 text-red-500" />
              <h3 className="font-display font-semibold">Lineage & Traditions</h3>
            </div>
            <CardContent className="p-8 text-center text-muted-foreground">
               <Heart className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p>Your family traditions and lineage tracking will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="ancestry" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-stone-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Users className="w-5 h-5 text-stone-500" />
              <h3 className="font-display font-semibold">Ancestry</h3>
            </div>
            <CardContent className="p-8 text-center text-muted-foreground">
               <Map className="w-12 h-12 mx-auto mb-4 opacity-20" />
               <p>Ancestry map and historical records will appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
