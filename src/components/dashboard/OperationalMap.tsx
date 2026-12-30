import { MapPin, Truck, AlertTriangle } from "lucide-react";

const trucks = [
  { id: "CM-01", x: 25, y: 35, status: "active", route: "Rota 3" },
  { id: "CM-04", x: 55, y: 20, status: "active", route: "Rota 7" },
  { id: "CM-07", x: 70, y: 55, status: "delayed", route: "Rota 12" },
  { id: "CM-02", x: 40, y: 65, status: "active", route: "Rota 1" },
  { id: "CM-09", x: 15, y: 75, status: "active", route: "Rota 5" },
  { id: "CM-11", x: 82, y: 30, status: "incident", route: "Rota 9" },
];

const zones = [
  { name: "Ingombota", x: 20, y: 30, w: 20, h: 18 },
  { name: "Maianga", x: 48, y: 14, w: 22, h: 16 },
  { name: "Rangel", x: 62, y: 45, w: 24, h: 22 },
  { name: "Sambizanga", x: 10, y: 60, w: 18, h: 22 },
  { name: "Cazenga", x: 75, y: 22, w: 18, h: 16 },
];

const statusColor: Record<string, string> = {
  active: "bg-success",
  delayed: "bg-warning",
  incident: "bg-destructive",
};

export function OperationalMap() {
  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Mapa Operacional - Luanda</h3>
        <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" /> Activo</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-warning" /> Atrasado</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-destructive" /> Incidente</span>
        </div>
      </div>

      <div className="relative w-full" style={{ paddingBottom: "45%" }}>
        {/* Map background - logistics style gray */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted/60 to-muted">
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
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
              className="absolute border border-info/30 bg-info/5 rounded"
              style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
            >
              <span className="absolute top-1 left-1.5 text-[9px] font-medium text-info/70">{z.name}</span>
            </div>
          ))}

          {/* Route lines */}
          <svg className="absolute inset-0 w-full h-full">
            <polyline points="25%,35% 35%,40% 40%,65%" fill="none" stroke="hsl(var(--success))" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
            <polyline points="55%,20% 60%,35% 70%,55%" fill="none" stroke="hsl(var(--warning))" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
          </svg>

          {/* Trucks */}
          {trucks.map((t) => (
            <button
              key={t.id}
              className="absolute group cursor-pointer"
              style={{ left: `${t.x}%`, top: `${t.y}%`, transform: "translate(-50%, -50%)" }}
              title={`${t.id} - ${t.route}`}
            >
              <div className={`p-1 rounded ${statusColor[t.status]} shadow-sm`}>
                {t.status === "incident" ? (
                  <AlertTriangle className="h-3 w-3 text-destructive-foreground" />
                ) : (
                  <Truck className="h-3 w-3 text-success-foreground" />
                )}
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-foreground/90 text-primary-foreground text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {t.id} · {t.route}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
