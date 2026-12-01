import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Bell, Search, Bot, LogOut } from "lucide-react";
import { useState } from "react";
import { AIChatPanel } from "@/components/ai/AIChatPanel";
import { useAuth } from "@/lib/auth";

export function AppLayout() {
  const [aiOpen, setAiOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const avatarLetter = user?.avatarLetter || user?.displayName?.charAt(0)?.toUpperCase() || 'U';

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="h-14 flex items-center justify-between px-4 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="lg:hidden" />
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search LifeSync..."
                  className="pl-9 pr-4 py-1.5 rounded-xl bg-muted/50 border border-border/50 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setAiOpen(!aiOpen)} className="p-2 rounded-xl hover:bg-muted/50 transition-colors relative">
                <Bot className="w-5 h-5 text-muted-foreground" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary animate-pulse-soft" />
              </button>
              <button className="p-2 rounded-xl hover:bg-muted/50 transition-colors relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
              </button>
              {/* User avatar + dropdown */}
              <div className="relative ml-2">
                <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 hover:bg-muted/50 rounded-xl px-2 py-1 transition-colors">
                  <div className="w-8 h-8 rounded-full gradient-coral flex items-center justify-center text-xs font-bold text-primary-foreground">
                    {avatarLetter}
                  </div>
                  <span className="text-sm font-medium text-foreground hidden md:block max-w-[120px] truncate">
                    {user?.displayName || 'User'}
                  </span>
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-xl shadow-lg z-50 py-1 animate-fade-in-up">
                      <div className="px-3 py-2 border-b border-border/50">
                        <p className="text-sm font-semibold text-foreground truncate">{user?.displayName}</p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                      <button
                        onClick={async () => { setMenuOpen(false); await logout(); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-muted/50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>

        {/* AI Chat Panel */}
        <AIChatPanel open={aiOpen} onClose={() => setAiOpen(false)} />
      </div>
    </SidebarProvider>
  );
}
