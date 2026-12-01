import { useState } from "react";
import { StickyNote, Pin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useNotes, useCreateNote, useDeleteNote, useToggleNotePin } from "@/hooks/api/useNotes";

export default function QuickNotesPage() {
  const [text, setText] = useState("");
  const { data: notes, isLoading } = useNotes();
  const createNote = useCreateNote();
  const deleteNote = useDeleteNote();
  const pinNote = useToggleNotePin();
  const noteList = (notes as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2"><StickyNote className="w-6 h-6 text-amber" /> Quick Notes</h1>
      <Card className="pillar-card">
        <CardContent className="p-4">
          <textarea className="w-full p-3 rounded-xl border border-border/50 bg-muted/30 text-sm resize-none h-20" placeholder="Quick note..."
            value={text} onChange={e => setText(e.target.value)} />
          <button className="mt-2 w-full py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
            onClick={() => { if (text.trim()) { createNote.mutate({ content: text }); setText(""); }}} disabled={createNote.isPending}>Save Note</button>
        </CardContent>
      </Card>
      <Card className="pillar-card">
        <CardHeader className="pb-2"><CardTitle className="font-display text-lg">All Notes</CardTitle></CardHeader>
        <CardContent>
          {isLoading ? <SkeletonLoader className="h-32" /> : (
            noteList.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center p-8">No notes yet — jot something down! 📝</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {noteList.map((n: any) => (
                  <div key={n.id} className={`p-4 rounded-xl ${n.isPinned ? "bg-amber-light/30 border border-amber/20" : "bg-muted/30"}`}>
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-sm whitespace-pre-wrap flex-1">{n.content || n.text}</p>
                      <div className="flex gap-1 ml-2 shrink-0">
                        <button onClick={() => pinNote.mutate(n.id)}><Pin className={`w-3.5 h-3.5 ${n.isPinned ? "text-amber fill-amber" : "text-muted-foreground"}`} /></button>
                        <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => deleteNote.mutate(n.id)}>✕</button>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ''}</p>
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
