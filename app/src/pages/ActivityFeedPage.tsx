import { Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useNotifications, useMarkNotificationRead } from "@/hooks/api/useSettings";

export default function ActivityFeedPage() {
  const { data, isLoading } = useNotifications();
  const markRead = useMarkNotificationRead();
  const notifications = (data as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center"><Bell className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Activity Feed</h1><p className="text-sm text-muted-foreground">What's been happening</p></div>
      </div>
      <Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🔔 Notifications</CardTitle></CardHeader><CardContent>
        {isLoading ? <SkeletonLoader className="h-32" /> : notifications.length === 0 ? (
          <div className="text-center p-8">
            <Bell className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">No notifications yet — activity will appear here as you use the app! 🔔</p>
          </div>
        ) : (
          <div className="space-y-2">{notifications.map((n: any) => (
            <div key={n.id} className={`flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer ${n.readAt ? "bg-muted/20" : "bg-primary/5 border border-primary/10"}`}
              onClick={() => { if (!n.readAt) markRead.mutate(n.id); }}>
              <div className={`w-2 h-2 rounded-full shrink-0 ${n.readAt ? "bg-transparent" : "bg-primary"}`} />
              <div className="flex-1"><p className={`text-sm ${n.readAt ? "text-muted-foreground" : "font-medium"}`}>{n.title || n.message}</p>
              <p className="text-xs text-muted-foreground">{n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ''}</p></div>
              {n.type && <Badge variant="secondary" className="text-[10px] capitalize">{n.type}</Badge>}
            </div>
          ))}</div>
        )}
      </CardContent></Card>
    </div>
  );
}
