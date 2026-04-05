import { useState } from "react";
import { Bell, AlertTriangle, Wifi, WifiOff, Trash2, CheckCircle2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

interface Notification {
  id: string;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "critical", title: "Sensor S-005 Crítico", message: "Nível de enchimento atingiu 95% — Rangel", time: "2 min", read: false },
  { id: "2", type: "warning", title: "Bateria Baixa", message: "Sensor S-004 com 18% de bateria — Maianga", time: "8 min", read: false },
  { id: "3", type: "critical", title: "Sensor Offline", message: "S-006 sem comunicação há 3 horas — Rangel", time: "15 min", read: false },
  { id: "4", type: "info", title: "Rota Concluída", message: "Rota 1 concluída pela Equipa Delta", time: "22 min", read: true },
  { id: "5", type: "warning", title: "Camião Atrasado", message: "CM-07 com 20 min de atraso na Rota 12", time: "35 min", read: true },
  { id: "6", type: "success", title: "Incidente Resolvido", message: "INC-004 — Acesso desbloqueado no Kinaxixi", time: "1h", read: true },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  critical: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  warning: { icon: WifiOff, color: "text-warning", bg: "bg-warning/10" },
  info: { icon: Wifi, color: "text-info", bg: "bg-info/10" },
  success: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
};

export function NotificationsDropdown() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="relative p-1.5 rounded-md hover:bg-muted transition-colors">
          <Bell className="h-4 w-4 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground flex items-center justify-center animate-pulse-dot">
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
  );
}
