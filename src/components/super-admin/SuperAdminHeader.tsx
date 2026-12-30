import { Bell, Search, Shield, Command, AlertTriangle, CheckCircle2, WifiOff, Info, Clock, Trash2 } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SuperAdminBreadcrumb } from "./SuperAdminBreadcrumb";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

interface SANotification {
  id: string;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: SANotification[] = [
  { id: "1", type: "critical", title: "Pagamento Vencido", message: "VerdeAngola, SA - pagamento vencido há 22 dias", time: "2 min", read: false },
  { id: "2", type: "warning", title: "Novo Tenant Pendente", message: "CleanCity Benguela aguarda activação", time: "15 min", read: false },
  { id: "3", type: "info", title: "Plano Atualizado", message: "EcoRecolha Angola migrou para Profissional", time: "1h", read: false },
  { id: "4", type: "success", title: "Pagamento Recebido", message: "LuandaLimpa - 750.000 AOA confirmado", time: "2h", read: true },
  { id: "5", type: "warning", title: "Limite de Sensores", message: "Limpa Huambo a 90% do limite do plano Base", time: "3h", read: true },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  critical: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  warning: { icon: WifiOff, color: "text-warning", bg: "bg-warning/10" },
  info: { icon: Info, color: "text-info", bg: "bg-info/10" },
  success: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
};

export function SuperAdminHeader() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border/70 bg-card/85 backdrop-blur-md flex items-center justify-between px-4 sm:px-5 gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground shrink-0" />
        <div className="h-4 w-px bg-border hidden sm:block" />
        <div className="hidden sm:block">
          <SuperAdminBreadcrumb />
        </div>
      </div>

      <div className="flex-1 max-w-md mx-auto hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquisar entidades, utilizadores, configurações..."
            className="h-9 w-full rounded-xl border border-transparent bg-muted/70 pl-9 pr-12 text-xs placeholder:text-muted-foreground/80 transition-colors focus:bg-card focus:border-ring/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
            <Command className="h-2.5 w-2.5" /> K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Notifications Dropdown */}
        <Popover open={notifOpen} onOpenChange={setNotifOpen}>
          <PopoverTrigger asChild>
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="h-4 w-4 text-muted-foreground" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">Notificações</h3>
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-info" onClick={markAllRead}>
                  Marcar todas como lidas
                </Button>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-border">
              {notifications.map(n => {
                const cfg = typeConfig[n.type];
                const Icon = cfg.icon;
                return (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors cursor-pointer ${!n.read ? "bg-muted/10" : ""}`}
                    onClick={() => markRead(n.id)}
                  >
                    <div className={`p-1.5 rounded ${cfg.bg} mt-0.5 shrink-0`}>
                      <Icon className={`h-3.5 w-3.5 ${cfg.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-foreground">{n.title}</span>
                        {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-info shrink-0" />}
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{n.message}</p>
                      <span className="text-[9px] text-muted-foreground mt-0.5 block">{n.time} atrás</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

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
      </div>
    </header>
  );
}
