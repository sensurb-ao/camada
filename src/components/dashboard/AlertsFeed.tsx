import { AlertTriangle, WifiOff, TrendingUp, Flame } from "lucide-react";

interface Alert {
  id: string;
  type: "critical" | "offline" | "surge" | "prediction";
  message: string;
  time: string;
}

const alerts: Alert[] = [
  { id: "1", type: "critical", message: "C-008 em Sambizanga atingiu 95% - recolha urgente", time: "1 min" },
  { id: "2", type: "critical", message: "C-003 em Maianga atingiu 92% - recolha urgente", time: "3 min" },
  { id: "3", type: "prediction", message: "C-014 em Cazenga previsto cheio em 45 minutos", time: "5 min" },
  { id: "4", type: "offline", message: "Sensor C-006 em Rangel offline há 3 horas", time: "12 min" },
  { id: "5", type: "surge", message: "Sambizanga com aumento anormal de resíduos (+34%)", time: "25 min" },
  { id: "6", type: "prediction", message: "C-007 em Sambizanga previsto cheio em 3 horas", time: "30 min" },
];

const alertConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  critical: { icon: Flame, color: "text-destructive", bg: "bg-destructive/10" },
  offline: { icon: WifiOff, color: "text-muted-foreground", bg: "bg-muted" },
  surge: { icon: TrendingUp, color: "text-orange", bg: "bg-orange/10" },
  prediction: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
};

export function AlertsFeed() {
  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Alertas</h3>
        <span className="text-[11px] text-destructive font-medium animate-pulse-dot">
          {alerts.filter(a => a.type === "critical").length} críticos
        </span>
      </div>

      <div className="divide-y divide-border max-h-[250px] sm:max-h-[300px] overflow-y-auto">
        {alerts.map((alert) => {
          const cfg = alertConfig[alert.type];
          const Icon = cfg.icon;
          return (
            <div key={alert.id} className="flex items-start gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors">
              <div className={`p-1 rounded ${cfg.bg} mt-0.5`}>
                <Icon className={`h-3 w-3 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-foreground leading-relaxed">{alert.message}</p>
              </div>
              <span className="text-[10px] text-muted-foreground shrink-0">{alert.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
