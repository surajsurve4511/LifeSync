import { useState } from "react";
import { Home, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useInventoryRooms, useCreateRoom, useDeleteRoom, useInventorySummary } from "@/hooks/api/useInventory";

export default function HomeInventoryPage() {
  const [room, setRoom] = useState("");
  const { data: rooms, isLoading } = useInventoryRooms();
  const { data: summary } = useInventorySummary();
  const create = useCreateRoom(); const del = useDeleteRoom();
  const roomList = (rooms as any[]) || [];
  const sumData = (summary as any) || {};

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-teal-500 to-green-600 flex items-center justify-center"><Home className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Home Inventory</h1><p className="text-sm text-muted-foreground">Track everything in your home</p></div>
      </div>
      {sumData.totalItems != null && (
        <div className="grid grid-cols-2 gap-4">
          <Card className="pillar-card-static"><CardContent className="p-4 text-center"><p className="text-xs text-muted-foreground">Rooms</p><p className="text-lg font-bold">{sumData.totalRooms || roomList.length}</p></CardContent></Card>
          <Card className="pillar-card-static"><CardContent className="p-4 text-center"><p className="text-xs text-muted-foreground">Items</p><p className="text-lg font-bold">{sumData.totalItems || 0}</p></CardContent></Card>
        </div>
      )}
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🏠 Rooms</CardTitle></CardHeader><CardContent>
        <div className="flex gap-2 mb-4">
          <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Add room (Kitchen, Bedroom)..." value={room} onChange={e => setRoom(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && room.trim()) { create.mutate({ name: room }); setRoom(""); }}} />
          <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={create.isPending}
            onClick={() => { if (room.trim()) { create.mutate({ name: room }); setRoom(""); }}}>Add</button>
        </div>
        {isLoading ? <SkeletonLoader className="h-24" /> : roomList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No rooms — add your home's spaces! 🏠</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{roomList.map((r: any) => (
            <div key={r.id} className="p-4 rounded-xl bg-muted/30 flex items-center gap-3">
              <Home className="w-5 h-5 text-teal-500 shrink-0" />
              <div className="flex-1"><p className="font-semibold text-sm">{r.name}</p><p className="text-xs text-muted-foreground">{r.items?.length || r.itemCount || 0} items</p></div>
              <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => del.mutate(r.id)}>✕</button>
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
