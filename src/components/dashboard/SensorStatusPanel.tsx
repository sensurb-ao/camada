import { Wifi, WifiOff, BatteryLow, AlertTriangle, Activity, ThermometerSun } from "lucide-react";

const sensors = [
  { id: "S-001", zone: "Ingombota", fill: 72, battery: 92, status: "online", lastUpdate: "2 min" },
  { id: "S-002", zone: "Ingombota", fill: 45, battery: 78, status: "online", lastUpdate: "3 min" },
  { id: "S-003", zone: "Maianga", fill: 88, battery: 65, status: "online", lastUpdate: "1 min" },
  { id: "S-004", zone: "Maianga", fill: 30, battery: 18, status: "low_battery", lastUpdate: "8 min" },
  { id: "S-005", zone: "Rangel", fill: 95, battery: 85, status: "alert", lastUpdate: "1 min" },
  { id: "S-006", zone: "Rangel", fill: 0, battery: 0, status: "offline", lastUpdate: "3h" },
  { id: "S-007", zone: "Sambizanga", fill: 60, battery: 71, status: "online", lastUpdate: "4 min" },
  { id: "S-008", zone: "Sambizanga", fill: 82, battery: 45, status: "alert", lastUpdate: "2 min" },
  { id: "S-009", zone: "Cazenga", fill: 38, battery: 88, status: "online", lastUpdate: "1 min" },
  { id: "S-010", zone: "Cazenga", fill: 55, battery: 55, status: "online", lastUpdate: "5 min" },
  { id: "S-011", zone: "Maianga", fill: 20, battery: 94, status: "online", lastUpdate: "2 min" },
  { id: "S-012", zone: "Ingombota", fill: 67, battery: 12, status: "low_battery", lastUpdate: "12 min" },
];

const statusCfg: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  online: { label: "Online", color: "text-success bg-success/10", icon: Wifi },
  low_battery: { label: "Bateria Baixa", color: "text-warning bg-warning/10", icon: BatteryLow },
  alert: { label: "Cheio", color: "text-destructive bg-destructive/10", icon: AlertTriangle },
  offline: { label: "Offline", color: "text-muted-foreground bg-muted", icon: WifiOff },
};

function getFillColor(fill: number) {
  if (fill >= 85) return "bg-destructive";
  if (fill >= 60) return "bg-warning";
  return "bg-success";
}

export function SensorStatusPanel() {
  const online = sensors.filter(s => s.status === "online").length;
  const alerts = sensors.filter(s => s.status === "alert").length;
  const lowBat = sensors.filter(s => s.status === "low_battery").length;
  const offline = sensors.filter(s => s.status === "offline").length;

  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Status dos Sensores</h3>
        <span className="text-[11px] text-muted-foreground">{sensors.length} sensores</span>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-4 border-b border-border">
        {[
          { label: "Online", value: online, color: "text-success" },
          { label: "Cheios", value: alerts, color: "text-destructive" },
          { label: "Bat. Baixa", value: lowBat, color: "text-warning" },
          { label: "Offline", value: offline, color: "text-muted-foreground" },
        ].map(s => (
          <div key={s.label} className="flex flex-col items-center py-2.5 border-r border-border last:border-0">
            <span className={`text-base font-semibold leading-none ${s.color}`}>{s.value}</span>
            <span className="text-[10px] text-muted-foreground mt-0.5">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Sensor list */}
      <div className="divide-y divide-border max-h-[320px] overflow-y-auto">
        {sensors.map((s) => {
          const cfg = statusCfg[s.status];
          const Icon = cfg.icon;
          return (
            <div key={s.id} className="flex items-center gap-3 px-4 py-2 hover:bg-muted/30 transition-colors">
              <div className={`p-1 rounded ${cfg.color}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">{s.id}</span>
                  <span className="text-[10px] text-muted-foreground">{s.zone}</span>
                </div>
                {s.status !== "offline" && (
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-muted-foreground">Nível:</span>
                      <div className="w-12 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full rounded-full ${getFillColor(s.fill)}`} style={{ width: `${s.fill}%` }} />
                      </div>
                      <span className="text-[10px] text-muted-foreground w-6">{s.fill}%</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">·</span>
                    <span className="text-[10px] text-muted-foreground">Bat: {s.battery}%</span>
                  </div>
                )}
              </div>
              <div className="text-right shrink-0">
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                <div className="text-[9px] text-muted-foreground mt-0.5">{s.lastUpdate} atrás</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
