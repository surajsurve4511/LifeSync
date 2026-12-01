import { useState } from "react";
import { BookOpen, PenLine } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useJournalEntries, useCreateJournalEntry, useDeleteJournalEntry } from "@/hooks/api/useJournal";

export default function JournalPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { data: entries, isLoading } = useJournalEntries();
  const createEntry = useCreateJournalEntry();
  const deleteEntry = useDeleteJournalEntry();
  const entryList = (entries as any[]) || [];

  const handleCreate = () => {
    if (title.trim() && content.trim()) {
      createEntry.mutate({ title, content });
      setTitle(""); setContent("");
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2"><BookOpen className="w-6 h-6 text-lavender" /> Journal</h1>

      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg flex items-center gap-2"><PenLine className="w-5 h-5" /> New Entry</CardTitle></CardHeader>
        <CardContent>
          <input className="w-full p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm mb-2" placeholder="Title..." value={title} onChange={e => setTitle(e.target.value)} />
          <textarea className="w-full p-3 rounded-xl border border-border/50 bg-muted/30 text-sm resize-none h-24" placeholder="What's on your mind..." value={content} onChange={e => setContent(e.target.value)} />
          <button className="mt-2 w-full py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium" onClick={handleCreate} disabled={createEntry.isPending}>Save Entry</button>
        </CardContent>
      </Card>

      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg">Past Entries</CardTitle></CardHeader>
        <CardContent>
          {isLoading ? <SkeletonLoader className="h-32" /> : (
            entryList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center p-8">No journal entries — start writing your story! ✍️</p>
            ) : (
              <div className="space-y-3">
                {entryList.map((e: any) => (
                  <div key={e.id} className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold">{e.title}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{e.createdAt ? new Date(e.createdAt).toLocaleDateString() : ''}</span>
                        <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => deleteEntry.mutate(e.id)}>✕</button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{e.content}</p>
                    {e.mood && <Badge variant="secondary" className="text-[10px] mt-2">{e.mood}</Badge>}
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
