import { Bell, Search, Truck, AlertTriangle, WifiOff, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function SystemPulseBar() {
  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 gap-4 shrink-0">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Pesquisar rotas, camiões, equipas..."
            className="h-8 w-64 rounded-md border border-input bg-background pl-8 pr-3 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex items-center gap-5 text-xs font-medium">
        <PulseIndicator icon={Truck} value={12} label="Activos" color="text-success" />
        <PulseIndicator icon={AlertTriangle} value={3} label="Incidentes" color="text-destructive" />
        <PulseIndicator icon={WifiOff} value={1} label="Offline" color="text-warning" />
        <span className="text-muted-foreground">|</span>
        <span className="text-muted-foreground">88% Progresso Diário</span>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-1.5 rounded-md hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-0.5 right-0.5 h-2 w-2 rounded-full bg-destructive animate-pulse-dot" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
            <User className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground hidden lg:block">Admin</span>
        </div>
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
