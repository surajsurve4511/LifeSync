import { useState } from "react";
import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useDocuments, useCreateDocument, useDeleteDocument } from "@/hooks/api/useDocuments";

export default function DocumentsVaultPage() {
  const [doc, setDoc] = useState({ title: "", category: "personal", notes: "" });
  const { data, isLoading } = useDocuments();
  const create = useCreateDocument(); const del = useDeleteDocument();
  const docs = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"><FileText className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Documents Vault</h1><p className="text-sm text-muted-foreground">Securely organize important documents</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">📁 Documents</CardTitle></CardHeader><CardContent>
        <div className="grid grid-cols-4 gap-2 mb-4">
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Document title..." value={doc.title} onChange={e => setDoc(p=>({...p, title: e.target.value}))} />
          <select className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={doc.category} onChange={e => setDoc(p=>({...p, category: e.target.value}))}>
            <option value="personal">Personal</option><option value="financial">Financial</option><option value="medical">Medical</option><option value="legal">Legal</option><option value="insurance">Insurance</option><option value="property">Property</option>
          </select>
          <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Notes..." value={doc.notes} onChange={e => setDoc(p=>({...p, notes: e.target.value}))} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (doc.title.trim()) { create.mutate(doc); setDoc({ title: "", category: "personal", notes: "" }); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : docs.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No documents — organize your important papers! 📁</p> : (
          <div className="space-y-2">{docs.map((d: any) => (
            <div key={d.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
              <FileText className="w-5 h-5 text-indigo-500 shrink-0" />
              <div className="flex-1"><p className="text-sm font-medium">{d.title}</p>{d.notes && <p className="text-xs text-muted-foreground">{d.notes}</p>}</div>
              <Badge variant="secondary" className="text-[10px] capitalize">{d.category || 'personal'}</Badge>
              <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(d.id)}>✕</button>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
