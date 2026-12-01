import {
  Home, Heart, Home as HomeIcon, DollarSign, Baby, Activity,
  Briefcase, Target, Users, Bot, Settings, ChevronLeft, ChevronRight,
  PawPrint, Car, Flame, Calendar, BookOpen, Plane, Leaf, StickyNote,
  Clock, AlertTriangle, FileText, GraduationCap, Smile, Bell, Package
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const pillars = [
  { title: "Home", url: "/", icon: Home },
  { title: "Relationship", url: "/relationship", icon: Heart },
  { title: "Household", url: "/household", icon: HomeIcon },
  { title: "Finances", url: "/finances", icon: DollarSign },
  { title: "Family", url: "/family", icon: Baby },
  { title: "Health", url: "/health", icon: Activity },
  { title: "Career", url: "/career", icon: Briefcase },
  { title: "Future Planning", url: "/future", icon: Target },
  { title: "Social", url: "/social", icon: Users },
  { title: "Pets", url: "/pets", icon: PawPrint },
  { title: "Vehicles", url: "/vehicles", icon: Car },
];

const dailyLife = [
  { title: "Habits", url: "/habits", icon: Flame },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Journal", url: "/journal", icon: BookOpen },
  { title: "Notes", url: "/notes", icon: StickyNote },
  { title: "Mindfulness", url: "/mindfulness", icon: Leaf },
  { title: "Trips", url: "/trips", icon: Plane },
];

const quickAccess = [
  { title: "Advisors", url: "/advisors", icon: Briefcase },
  { title: "Timeline", url: "/life-timeline", icon: Clock },
  { title: "Goals", url: "/couple-goals", icon: Target },
  { title: "Wellbeing", url: "/wellbeing", icon: Smile },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "Inventory", url: "/home-inventory", icon: Package },
  { title: "Emergency", url: "/emergency", icon: AlertTriangle },
  { title: "Academy", url: "/academy", icon: GraduationCap },
  { title: "Activity", url: "/activity", icon: Bell },
];

const extras = [
  { title: "AI Assistant", url: "/ai-assistant", icon: Bot },
  { title: "Settings", url: "/settings", icon: Settings },
];

import { useAuth } from "@/lib/auth";

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { user } = useAuth();

  const name = user?.displayName || user?.email?.split('@')[0] || "User";
  const initial = name.charAt(0).toUpperCase();

  return (
    <Sidebar collapsible="icon" className="border-r border-border/50">
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl gradient-coral flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">LifeSync</span>
          </div>
        )}
        <button onClick={toggleSidebar} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            {!collapsed && "Life Pillars"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {pillars.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <NavLink to={item.url} end={item.url === "/"} className="hover:bg-muted/50 rounded-xl px-3 py-2" activeClassName="bg-primary/10 text-primary font-semibold">
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            {!collapsed && "Daily Life"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dailyLife.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <NavLink to={item.url} className="hover:bg-muted/50 rounded-xl px-3 py-2" activeClassName="bg-primary/10 text-primary font-semibold">
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            {!collapsed && "Quick Access"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {quickAccess.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <NavLink to={item.url} className="hover:bg-muted/50 rounded-xl px-3 py-2" activeClassName="bg-primary/10 text-primary font-semibold">
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
            {!collapsed && "Tools"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {extras.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <NavLink to={item.url} className="hover:bg-muted/50 rounded-xl px-3 py-2" activeClassName="bg-primary/10 text-primary font-semibold">
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <div className="mt-auto p-4">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50 border border-border/50 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-sm font-bold text-primary-foreground shadow-sm">
                {initial}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate text-foreground">{name}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                  Synced
                </p>
              </div>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
