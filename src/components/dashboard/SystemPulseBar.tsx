import { Search, Truck, AlertTriangle, WifiOff } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationsDropdown } from "./NotificationsDropdown";

export function SystemPulseBar() {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border/70 bg-card/85 backdrop-blur-md flex items-center justify-between px-3 sm:px-5 gap-2 sm:gap-4 shrink-0">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground shrink-0 rounded-lg" />
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/80" />
          <input
            type="text"
            placeholder="Pesquisar rotas, camiões, equipas..."
            className="h-9 w-44 md:w-60 lg:w-72 rounded-xl border border-transparent bg-muted/70 pl-9 pr-3 text-xs placeholder:text-muted-foreground/80 transition-colors focus:bg-card focus:border-ring/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center gap-2 lg:gap-2.5 text-xs font-medium">
        <PulseIndicator icon={Truck} value={12} label="Activos" color="text-success" bg="bg-success/10" />
        <PulseIndicator icon={AlertTriangle} value={3} label="Incidentes" color="text-destructive" bg="bg-destructive/10" />
        <PulseIndicator icon={WifiOff} value={1} label="Offline" color="text-warning" bg="bg-warning/10" />
        <span className="h-4 w-px bg-border mx-1 hidden lg:inline-block" />
        <span className="text-muted-foreground hidden lg:inline text-[11px]">
          <span className="font-semibold text-foreground">88%</span> Progresso Diário
        </span>
      </div>

      <div className="flex md:hidden items-center gap-2 text-[10px] font-medium">
        <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-success"><Truck className="h-3 w-3" /> 12</span>
        <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-destructive"><AlertTriangle className="h-3 w-3" /> 3</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <NotificationsDropdown />
      </div>
    </header>
  );
}

function PulseIndicator({
  icon: Icon,
  value,
  label,
  color,
  bg,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
  color: string;
  bg: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${bg}`}>
      <Icon className={`h-3.5 w-3.5 ${color}`} />
      <span className="text-foreground font-semibold">{value}</span>
      <span className="text-muted-foreground text-[11px]">{label}</span>
    </div>
  );
}
