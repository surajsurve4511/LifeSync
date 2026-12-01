import { useState } from "react";
import { Users, Gift, Calendar, Heart, Cake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import {
  useFriendContacts, useCreateContact, useDeleteContact,
  useGiftTracker, useCreateGift,
  useSocialEvents, useCreateSocialEvent, useDeleteSocialEvent,
} from "@/hooks/api/useSocial";

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState("friends");
  const [friend, setFriend] = useState({ name: "", relationship: "", phone: "", birthday: "" });
  const [gift, setGift] = useState({ item: "", forPerson: "", occasion: "", budget: "" });
  const [event, setEvent] = useState({ title: "", date: "", location: "" });

  const { data: friends, isLoading: lf } = useFriendContacts();
  const { data: gifts, isLoading: lg } = useGiftTracker();
  const { data: events, isLoading: le } = useSocialEvents();

  const addFriend = useCreateContact(); const delFriend = useDeleteContact();
  const addGift = useCreateGift();
  const addEvent = useCreateSocialEvent(); const delEvent = useDeleteSocialEvent();

  const friendList = (friends as any[]) || [];
  const giftList = (gifts as any[]) || [];
  const eventList = (events as any[]) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center"><Users className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Social & Community</h1><p className="text-sm text-muted-foreground">Nurture your tribe together</p></div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="friends">Friends</TabsTrigger>
          <TabsTrigger value="gifts">Gifts</TabsTrigger>
          <TabsTrigger value="events">Events</TabsTrigger>
        </TabsList>

        {/* FRIENDS */}
        <TabsContent value="friends"><Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">👥 Friends Circle</CardTitle></CardHeader><CardContent>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Name..." value={friend.name} onChange={e => setFriend(p=>({...p, name: e.target.value}))} />
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Relationship..." value={friend.relationship} onChange={e => setFriend(p=>({...p, relationship: e.target.value}))} />
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Phone..." value={friend.phone} onChange={e => setFriend(p=>({...p, phone: e.target.value}))} />
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={addFriend.isPending}
              onClick={() => { if (friend.name.trim()) { addFriend.mutate(friend); setFriend({ name: "", relationship: "", phone: "", birthday: "" }); }}}>Add</button>
          </div>
          {lf ? <SkeletonLoader className="h-24" /> : friendList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No friends added — build your circle! 👥</p> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{friendList.map((f: any) => (
              <div key={f.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">{(f.name || '?')[0]}</div>
                <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{f.name}</p><p className="text-xs text-muted-foreground">{f.relationship || 'Friend'} {f.phone ? `• ${f.phone}` : ''}</p></div>
                <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => delFriend.mutate(f.id)}>✕</button>
              </div>
            ))}</div>
          )}
        </CardContent></Card></TabsContent>

        {/* GIFTS */}
        <TabsContent value="gifts"><Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🎁 Gift Tracker</CardTitle></CardHeader><CardContent>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Gift idea..." value={gift.item} onChange={e => setGift(p=>({...p, item: e.target.value}))} />
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="For..." value={gift.forPerson} onChange={e => setGift(p=>({...p, forPerson: e.target.value}))} />
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Occasion..." value={gift.occasion} onChange={e => setGift(p=>({...p, occasion: e.target.value}))} />
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={addGift.isPending}
              onClick={() => { if (gift.item.trim()) { addGift.mutate(gift); setGift({ item: "", forPerson: "", occasion: "", budget: "" }); }}}>Add</button>
          </div>
          {lg ? <SkeletonLoader className="h-24" /> : giftList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No gifts tracked — never forget a gift! 🎁</p> : (
            <div className="space-y-2">{giftList.map((g: any) => (
              <div key={g.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <Gift className="w-4 h-4 text-amber shrink-0" />
                <div className="flex-1"><p className="text-sm font-medium">{g.item || g.gift}</p><p className="text-xs text-muted-foreground">{g.forPerson} • {g.occasion}</p></div>
                <Badge variant={g.purchased ? "default" : "secondary"} className="text-[10px]">{g.purchased ? "Bought" : "Idea"}</Badge>
              </div>
            ))}</div>
          )}
        </CardContent></Card></TabsContent>

        {/* EVENTS */}
        <TabsContent value="events"><Card className="pillar-card"><CardHeader className="pb-2"><CardTitle className="font-display text-lg">🎉 Social Events</CardTitle></CardHeader><CardContent>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Event title..." value={event.title} onChange={e => setEvent(p=>({...p, title: e.target.value}))} />
            <input type="date" className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" value={event.date} onChange={e => setEvent(p=>({...p, date: e.target.value}))} />
            <input className="p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm" placeholder="Location..." value={event.location} onChange={e => setEvent(p=>({...p, location: e.target.value}))} />
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm" disabled={addEvent.isPending}
              onClick={() => { if (event.title.trim()) { addEvent.mutate(event); setEvent({ title: "", date: "", location: "" }); }}}>Add</button>
          </div>
          {le ? <SkeletonLoader className="h-24" /> : eventList.length === 0 ? <p className="text-sm text-muted-foreground text-center p-6">No events planned — time to socialize! 🎉</p> : (
            <div className="space-y-2">{eventList.map((e: any) => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                <Calendar className="w-4 h-4 text-sky shrink-0" />
                <div className="flex-1"><p className="text-sm font-medium">{e.title || e.name}</p><p className="text-xs text-muted-foreground">{e.date ? new Date(e.date).toLocaleDateString() : ''} {e.location ? `• 📍 ${e.location}` : ''}</p></div>
                <button className="text-xs text-destructive/60 hover:text-destructive" onClick={() => delEvent.mutate(e.id)}>✕</button>
              </div>
            ))}</div>
          )}
        </CardContent></Card></TabsContent>
      </Tabs>
    </div>
  );
}
