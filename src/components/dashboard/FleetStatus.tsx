import { Truck, Wrench, PauseCircle, AlertTriangle } from "lucide-react";

const trucks = [
  { id: "CM-01", status: "operation", route: "Rota 3", team: "Alpha", load: 65, remaining: "42 min" },
  { id: "CM-02", status: "operation", route: "Rota 1", team: "Delta", load: 80, remaining: "18 min" },
  { id: "CM-04", status: "operation", route: "Rota 7", team: "Bravo", load: 45, remaining: "1h 05m" },
  { id: "CM-07", status: "delayed", route: "Rota 12", team: "Charlie", load: 55, remaining: "Atrasado" },
  { id: "CM-09", status: "operation", route: "Rota 5", team: "Echo", load: 30, remaining: "1h 22m" },
  { id: "CM-11", status: "maintenance", route: "—", team: "—", load: 0, remaining: "—" },
  { id: "CM-03", status: "stopped", route: "—", team: "Alpha", load: 0, remaining: "—" },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  operation: { label: "Em Operação", color: "bg-success/10 text-success", icon: Truck },
  delayed: { label: "Atrasado", color: "bg-warning/10 text-warning", icon: AlertTriangle },
  maintenance: { label: "Manutenção", color: "bg-info/10 text-info", icon: Wrench },
  stopped: { label: "Parado", color: "bg-muted text-muted-foreground", icon: PauseCircle },
};

export function FleetStatus() {
  return (
    <div className="border border-border rounded-md bg-card">
      <div className="px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Estado da Frota</h3>
      </div>
      <div className="divide-y divide-border">
        {trucks.map((t) => {
          const cfg = statusConfig[t.status];
          const Icon = cfg.icon;
          return (
            <div key={t.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors">
              <div className={`p-1.5 rounded ${cfg.color}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">{t.id}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  {t.route} · {t.team}
                </div>
              </div>
              {t.status === "operation" || t.status === "delayed" ? (
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-success" style={{ width: `${t.load}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-7 text-right">{t.load}%</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground">{t.remaining}</span>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
