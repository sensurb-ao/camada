import { Bell, Search, Truck, AlertTriangle, WifiOff, User, LogOut } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export function SystemPulseBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="h-12 sm:h-14 border-b border-border bg-card flex items-center justify-between px-3 sm:px-4 gap-2 sm:gap-4 shrink-0">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground shrink-0" />
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Pesquisar rotas, camiões, equipas..."
            className="h-8 w-40 md:w-56 lg:w-64 rounded-md border border-input bg-background pl-8 pr-3 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center gap-3 lg:gap-5 text-xs font-medium">
        <PulseIndicator icon={Truck} value={12} label="Activos" color="text-success" />
        <PulseIndicator icon={AlertTriangle} value={3} label="Incidentes" color="text-destructive" />
        <PulseIndicator icon={WifiOff} value={1} label="Offline" color="text-warning" />
        <span className="text-muted-foreground hidden lg:inline">|</span>
        <span className="text-muted-foreground hidden lg:inline">88% Progresso Diário</span>
      </div>

      {/* Mobile compact indicators */}
      <div className="flex md:hidden items-center gap-2 text-[10px] font-medium">
        <span className="flex items-center gap-1 text-success">
          <Truck className="h-3 w-3" /> 12
        </span>
        <span className="flex items-center gap-1 text-destructive">
          <AlertTriangle className="h-3 w-3" /> 3
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button className="relative p-1.5 rounded-md hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-0.5 right-0.5 h-2 w-2 rounded-full bg-destructive animate-pulse-dot" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
            <User className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground hidden lg:block">
            {user?.name ?? "Admin"}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-destructive"
          title="Terminar sessão"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

function PulseIndicator({
  icon: Icon,
  value,
  label,
  color,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className={`h-3.5 w-3.5 ${color}`} />
      <span className="text-foreground">{value}</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
