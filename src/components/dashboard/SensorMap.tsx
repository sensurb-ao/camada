import { Wifi, WifiOff, AlertTriangle, Battery, BatteryLow, BatteryWarning } from "lucide-react";

const sensorPoints = [
  { id: "S-001", x: 18, y: 28, status: "online", battery: 92, zone: "Ingombota", type: "Contentor" },
  { id: "S-002", x: 30, y: 38, status: "online", battery: 78, zone: "Ingombota", type: "Contentor" },
  { id: "S-003", x: 52, y: 18, status: "online", battery: 65, zone: "Maianga", type: "Contentor" },
  { id: "S-004", x: 60, y: 22, status: "low_battery", battery: 18, zone: "Maianga", type: "Contentor" },
  { id: "S-005", x: 68, y: 50, status: "online", battery: 85, zone: "Rangel", type: "Contentor" },
  { id: "S-006", x: 75, y: 58, status: "offline", battery: 0, zone: "Rangel", type: "Contentor" },
  { id: "S-007", x: 14, y: 65, status: "online", battery: 71, zone: "Sambizanga", type: "Contentor" },
  { id: "S-008", x: 22, y: 72, status: "alert", battery: 45, zone: "Sambizanga", type: "Contentor" },
  { id: "S-009", x: 80, y: 28, status: "online", battery: 88, zone: "Cazenga", type: "Contentor" },
  { id: "S-010", x: 85, y: 34, status: "online", battery: 55, zone: "Cazenga", type: "Contentor" },
  { id: "S-011", x: 42, y: 45, status: "online", battery: 94, zone: "Maianga", type: "Contentor" },
  { id: "S-012", x: 35, y: 60, status: "low_battery", battery: 12, zone: "Ingombota", type: "Contentor" },
];

const zones = [
  { name: "Ingombota", x: 12, y: 22, w: 24, h: 22 },
  { name: "Maianga", x: 44, y: 10, w: 24, h: 20 },
  { name: "Rangel", x: 60, y: 42, w: 24, h: 24 },
  { name: "Sambizanga", x: 8, y: 58, w: 22, h: 22 },
  { name: "Cazenga", x: 72, y: 20, w: 20, h: 20 },
];

const statusConfig: Record<string, { color: string; pulse: boolean }> = {
  online: { color: "bg-success", pulse: false },
  low_battery: { color: "bg-warning", pulse: true },
  offline: { color: "bg-destructive", pulse: false },
  alert: { color: "bg-destructive", pulse: true },
};

export function SensorMap() {
  const onlineCount = sensorPoints.filter(s => s.status === "online").length;
  const alertCount = sensorPoints.filter(s => s.status === "alert" || s.status === "low_battery").length;
  const offlineCount = sensorPoints.filter(s => s.status === "offline").length;

  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Mapa de Sensores — Luanda</h3>
        <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-success" /> Online ({onlineCount})
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-warning" /> Alerta ({alertCount})
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-destructive" /> Offline ({offlineCount})
          </span>
        </div>
      </div>

      <div className="relative w-full" style={{ paddingBottom: "45%" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-muted/60 to-muted">
          {/* Grid */}
          <svg className="absolute inset-0 w-full h-full opacity-15">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={`v-${i}`} x1={`${(i + 1) * 8}%`} y1="0" x2={`${(i + 1) * 8}%`} y2="100%" stroke="hsl(var(--border))" strokeWidth="1" />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={`${(i + 1) * 12}%`} x2="100%" y2={`${(i + 1) * 12}%`} stroke="hsl(var(--border))" strokeWidth="1" />
            ))}
          </svg>

          {/* Zones */}
          {zones.map((z) => (
            <div
              key={z.name}
              className="absolute border border-info/20 bg-info/5 rounded"
              style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
            >
              <span className="absolute top-1 left-1.5 text-[9px] font-medium text-info/60">{z.name}</span>
            </div>
          ))}

          {/* Route lines connecting sensors */}
          <svg className="absolute inset-0 w-full h-full">
            <polyline points="18%,28% 30%,38% 35%,60%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
            <polyline points="52%,18% 60%,22% 42%,45%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
            <polyline points="68%,50% 75%,58%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
            <polyline points="14%,65% 22%,72%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
            <polyline points="80%,28% 85%,34%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
          </svg>

          {/* Sensor points */}
          {sensorPoints.map((s) => {
            const cfg = statusConfig[s.status];
            return (
              <button
                key={s.id}
                className="absolute group cursor-pointer"
                style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
                title={`${s.id} — ${s.zone} — Bateria: ${s.battery}%`}
              >
                <div className="relative">
                  {cfg.pulse && (
                    <span className={`absolute inset-0 rounded-full ${cfg.color} animate-ping opacity-40`} />
                  )}
                  <div className={`relative h-3 w-3 rounded-full ${cfg.color} border-2 border-card shadow-sm`} />
                </div>
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-foreground/90 text-primary-foreground text-[9px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <div className="font-medium">{s.id} · {s.zone}</div>
                  <div className="text-[8px] opacity-80">Bateria: {s.battery}% · {s.type}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
