import { useState } from "react";
import { Home, CheckSquare, Wrench, Package, Store, Users, ShoppingCart, Info, Activity, AlertTriangle, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useChores, useAddChore, useUpdateChore,
  useInventory, useAddInventory,
  useShopping, useAddShopping,
  useContacts, useAddContact,
  useMaintenanceMatrix, useAddMaintenance,
  useDocumentExpirations, useAddDocument
} from "@/hooks/api/useHousehold";

export default function HouseholdPage() {
  const [activeTab, setActiveTab] = useState("labor");

  const [chore, setChore] = useState({ title: "", assigned_to: "", frequency: "Weekly" });
  const [maint, setMaint] = useState({ task_name: "", frequency_months: 6 });
  const [doc, setDoc] = useState({ document_name: "", person_name: "", expiration_date: "" });

  const { data: chores, isLoading: lc } = useChores();
  const { data: maintenance, isLoading: lm } = useMaintenanceMatrix();
  const { data: documents, isLoading: ld } = useDocumentExpirations();

  const addChore = useAddChore();
  const addMaintenance = useAddMaintenance();
  const addDoc = useAddDocument();

  const choreList = (chores as any[]) || [];
  const maintList = (maintenance as any[]) || [];
  const docList = (documents as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">Household OS</h1>
            <p className="text-sm text-muted-foreground">Manage the invisible mental load of life.</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-4 h-auto overflow-hidden">
          <TabsTrigger value="labor" className="py-3 text-xs sm:text-sm"><CheckSquare className="w-4 h-4 mr-2 hidden sm:block" />Labor</TabsTrigger>
          <TabsTrigger value="maintenance" className="py-3 text-xs sm:text-sm"><Wrench className="w-4 h-4 mr-2 hidden sm:block" />Maintenance</TabsTrigger>
          <TabsTrigger value="documents" className="py-3 text-xs sm:text-sm"><ShieldCheck className="w-4 h-4 mr-2 hidden sm:block" />Documents</TabsTrigger>
          <TabsTrigger value="supply" className="py-3 text-xs sm:text-sm"><ShoppingCart className="w-4 h-4 mr-2 hidden sm:block" />Supply</TabsTrigger>
        </TabsList>

        {/* --- MAINTENANCE MATRIX --- */}
        <TabsContent value="maintenance" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Wrench className="w-48 h-48 text-indigo-500" /></div>
            <div className="bg-gradient-to-r from-indigo-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <Wrench className="w-5 h-5 text-indigo-500" />
              <h3 className="font-display font-semibold">Automated Maintenance Matrix</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Task (e.g. Change HVAC Filter)" 
                  value={maint.task_name} onChange={e => setMaint(p=>({...p, task_name: e.target.value}))} />
                <input type="number" className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Freq (Months)" 
                  value={maint.frequency_months} onChange={e => setMaint(p=>({...p, frequency_months: Number(e.target.value)}))} />
                <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition" 
                  onClick={() => { if (maint.task_name.trim()) { addMaintenance.mutate(maint); setMaint({ task_name: "", frequency_months: 6 }); }}}>Add Matrix Task</button>
              </div>

              {lm ? <SkeletonLoader className="h-40" /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {maintList.length === 0 ? <p className="text-sm text-muted-foreground p-4 col-span-3 text-center">No maintenance tasks tracked.</p> :
                    maintList.map(m => (
                      <div key={m.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex flex-col group relative">
                        <div className="flex justify-between items-start mb-3">
                           <h4 className="font-semibold font-display text-base">{m.task_name}</h4>
                           <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30">Every {m.frequency_months} Mo</Badge>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- DOCUMENTS --- */}
        <TabsContent value="documents" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <Card className="pillar-card border-none shadow-md overflow-hidden relative">
            <div className="bg-gradient-to-r from-teal-500/10 to-transparent p-4 border-b border-border/50 flex items-center gap-2 relative z-10">
              <ShieldCheck className="w-5 h-5 text-teal-500" />
              <h3 className="font-display font-semibold">Document Expiration Tracker</h3>
            </div>
            <CardContent className="p-4 relative z-10">
               <div className="flex flex-col sm:flex-row gap-2 mb-6 bg-muted/30 p-3 rounded-2xl border border-border/50">
                <input className="flex-[2] p-2.5 rounded-xl border border-border/50 bg-background text-sm" placeholder="Doc (e.g. Passports, Leases)" 
                  value={doc.document_name} onChange={e => setDoc(p=>({...p, document_name: e.target.value}))} />
                <input type="date" className="flex-1 p-2.5 rounded-xl border border-border/50 bg-background text-sm" 
                  value={doc.expiration_date} onChange={e => setDoc(p=>({...p, expiration_date: e.target.value}))} />
                <button className="px-6 py-2 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition" 
                  onClick={() => { if (doc.document_name.trim()) { addDoc.mutate(doc); setDoc({ document_name: "", person_name: "", expiration_date: "" }); }}}>Track Expiration</button>
              </div>

              {ld ? <SkeletonLoader className="h-40" /> : (
                <div className="space-y-3">
                  {docList.length === 0 ? <p className="text-sm text-muted-foreground p-4 text-center">No documents tracked.</p> :
                    docList.map(d => (
                      <div key={d.id} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex items-center justify-between">
                         <h4 className="font-semibold font-display text-base">{d.document_name}</h4>
                         <p className="text-sm font-medium text-red-500 bg-red-50 dark:bg-red-950/30 px-3 py-1 rounded-lg border border-red-200 dark:border-red-900/50">Exp: {new Date(d.expiration_date).toLocaleDateString()}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="labor" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {/* Legacy Chores content */}
        </TabsContent>
        <TabsContent value="supply" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {/* Legacy Supply content */}
        </TabsContent>

      </Tabs>
    </div>
  );
}
