import { Bell, Search, LogOut, Shield, Command } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SuperAdminBreadcrumb } from "./SuperAdminBreadcrumb";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function SuperAdminHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border bg-card/95 backdrop-blur-sm flex items-center justify-between px-4 gap-4 shrink-0">
      {/* Left: Trigger + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground shrink-0" />
        <div className="h-4 w-px bg-border hidden sm:block" />
        <div className="hidden sm:block">
          <SuperAdminBreadcrumb />
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-md mx-auto hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar entidades, utilizadores, configurações..."
            className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-12 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
            <Command className="h-2.5 w-2.5" /> K
          </kbd>
        </div>
      </div>

      {/* Mobile search toggle */}
      <button
        onClick={() => setSearchOpen(!searchOpen)}
        className="p-1.5 rounded-md hover:bg-muted transition-colors md:hidden"
      >
        <Search className="h-4 w-4 text-muted-foreground" />
      </button>

      {/* Right: Notifications + Profile + Logout */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive animate-pulse" />
        </button>

        <div className="h-4 w-px bg-border" />

        <div className="flex items-center gap-2 pl-1">
          <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Shield className="h-4 w-4 text-primary" />
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-medium text-foreground leading-none">
              {user?.name ?? "Super Admin"}
            </p>
            <p className="text-[10px] text-muted-foreground leading-none mt-0.5">
              Administrador
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
          title="Terminar sessão"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
