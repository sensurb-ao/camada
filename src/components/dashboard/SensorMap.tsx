import { useState } from "react";
import { Wifi, WifiOff, AlertTriangle, BatteryLow, Signal, MapPin, Calendar, ThermometerSun, Trash2, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const sensorPoints = [
  { id: "S-001", x: 18, y: 28, status: "online", battery: 92, fill: 72, zone: "Ingombota", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.838", lng: "13.234", installedAt: "2024-01-15" },
  { id: "S-002", x: 30, y: 38, status: "online", battery: 78, fill: 45, zone: "Ingombota", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.840", lng: "13.236", installedAt: "2024-01-15" },
  { id: "S-003", x: 52, y: 18, status: "online", battery: 65, fill: 88, zone: "Maianga", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.830", lng: "13.240", installedAt: "2024-02-10" },
  { id: "S-004", x: 60, y: 22, status: "low_battery", battery: 18, fill: 30, zone: "Maianga", type: "Contentor", model: "SmartBin Lite 100", lat: "-8.828", lng: "13.242", installedAt: "2024-02-10" },
  { id: "S-005", x: 68, y: 50, status: "online", battery: 85, fill: 95, zone: "Rangel", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.845", lng: "13.250", installedAt: "2024-03-05" },
  { id: "S-006", x: 75, y: 58, status: "offline", battery: 0, fill: 0, zone: "Rangel", type: "Contentor", model: "SmartBin Lite 100", lat: "-8.848", lng: "13.252", installedAt: "2024-03-05" },
  { id: "S-007", x: 14, y: 65, status: "online", battery: 71, fill: 60, zone: "Sambizanga", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.820", lng: "13.230", installedAt: "2024-04-20" },
  { id: "S-008", x: 22, y: 72, status: "alert", battery: 45, fill: 82, zone: "Sambizanga", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.822", lng: "13.228", installedAt: "2024-04-20" },
  { id: "S-009", x: 80, y: 28, status: "online", battery: 88, fill: 38, zone: "Cazenga", type: "Contentor", model: "SmartBin Lite 100", lat: "-8.850", lng: "13.260", installedAt: "2024-05-12" },
  { id: "S-010", x: 85, y: 34, status: "online", battery: 55, fill: 55, zone: "Cazenga", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.852", lng: "13.262", installedAt: "2024-05-12" },
  { id: "S-011", x: 42, y: 45, status: "online", battery: 94, fill: 20, zone: "Maianga", type: "Contentor", model: "SmartBin Lite 100", lat: "-8.832", lng: "13.244", installedAt: "2024-06-01" },
  { id: "S-012", x: 35, y: 60, status: "low_battery", battery: 12, fill: 67, zone: "Ingombota", type: "Contentor", model: "SmartBin Pro 200", lat: "-8.842", lng: "13.238", installedAt: "2024-06-01" },
];

const zones = [
  { name: "Ingombota", x: 12, y: 22, w: 24, h: 22 },
  { name: "Maianga", x: 44, y: 10, w: 24, h: 20 },
  { name: "Rangel", x: 60, y: 42, w: 24, h: 24 },
  { name: "Sambizanga", x: 8, y: 58, w: 22, h: 22 },
  { name: "Cazenga", x: 72, y: 20, w: 20, h: 20 },
];

const statusConfig: Record<string, { color: string; pulse: boolean; label: string }> = {
  online: { color: "bg-success", pulse: false, label: "Online" },
  low_battery: { color: "bg-warning", pulse: true, label: "Bateria Baixa" },
  offline: { color: "bg-destructive", pulse: false, label: "Offline" },
  alert: { color: "bg-destructive", pulse: true, label: "Cheio" },
};

function getFillColor(fill: number) {
  if (fill >= 85) return "bg-destructive";
  if (fill >= 60) return "bg-warning";
  return "bg-success";
}

function getFillTextColor(fill: number) {
  if (fill >= 85) return "text-destructive";
  if (fill >= 60) return "text-warning";
  return "text-success";
}

export function SensorMap() {
  const [selected, setSelected] = useState<typeof sensorPoints[0] | null>(null);
  const onlineCount = sensorPoints.filter(s => s.status === "online").length;
  const alertCount = sensorPoints.filter(s => s.status === "alert" || s.status === "low_battery").length;
  const offlineCount = sensorPoints.filter(s => s.status === "offline").length;

  return (
    <>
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
            <svg className="absolute inset-0 w-full h-full opacity-15">
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`v-${i}`} x1={`${(i + 1) * 8}%`} y1="0" x2={`${(i + 1) * 8}%`} y2="100%" stroke="hsl(var(--border))" strokeWidth="1" />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <line key={`h-${i}`} x1="0" y1={`${(i + 1) * 12}%`} x2="100%" y2={`${(i + 1) * 12}%`} stroke="hsl(var(--border))" strokeWidth="1" />
              ))}
            </svg>

            {zones.map((z) => (
              <div
                key={z.name}
                className="absolute border border-info/20 bg-info/5 rounded"
                style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
              >
                <span className="absolute top-1 left-1.5 text-[9px] font-medium text-info/60">{z.name}</span>
              </div>
            ))}

            <svg className="absolute inset-0 w-full h-full">
              <polyline points="18%,28% 30%,38% 35%,60%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
              <polyline points="52%,18% 60%,22% 42%,45%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
              <polyline points="68%,50% 75%,58%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
              <polyline points="14%,65% 22%,72%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
              <polyline points="80%,28% 85%,34%" fill="none" stroke="hsl(var(--info))" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" />
            </svg>

            {sensorPoints.map((s) => {
              const cfg = statusConfig[s.status];
              return (
                <button
                  key={s.id}
                  className="absolute group cursor-pointer"
                  style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
                  onClick={() => setSelected(s)}
                  title={`${s.id} — ${s.zone}`}
                >
                  <div className="relative flex items-center justify-center">
                    {cfg.pulse && (
                      <span className={`absolute h-6 w-6 rounded-full ${cfg.color} animate-ping opacity-40`} />
                    )}
                    <div className={`relative flex items-center justify-center h-6 w-6 rounded-full ${cfg.color} border-2 border-card shadow-sm`}>
                      <Trash2 className="h-3 w-3 text-card" />
                    </div>
                  </div>
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-foreground/90 text-primary-foreground text-[9px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <div className="font-medium">{s.id} · {s.zone}</div>
                    <div className="text-[8px] opacity-80">Bat: {s.battery}% · Nível: {s.fill}%</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail modal on sensor click */}
      <Dialog open={!!selected} onOpenChange={open => !open && setSelected(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Signal className="h-4 w-4 text-info" />
              Sensor {selected?.id}
            </DialogTitle>
          </DialogHeader>
          {selected && (() => {
            const cfg = statusConfig[selected.status];
            return (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-md bg-muted/30 border border-border">
                  <div className={`p-2 rounded-md ${selected.status === "online" ? "bg-success/10" : selected.status === "alert" ? "bg-destructive/10" : selected.status === "low_battery" ? "bg-warning/10" : "bg-muted"}`}>
                    {selected.status === "online" ? <Wifi className="h-5 w-5 text-success" /> : selected.status === "offline" ? <WifiOff className="h-5 w-5 text-muted-foreground" /> : selected.status === "alert" ? <AlertTriangle className="h-5 w-5 text-destructive" /> : <BatteryLow className="h-5 w-5 text-warning" />}
                  </div>
                  <div>
                    <span className={`text-sm font-semibold ${selected.status === "online" ? "text-success" : selected.status === "alert" ? "text-destructive" : selected.status === "low_battery" ? "text-warning" : "text-muted-foreground"}`}>{cfg.label}</span>
                    <p className="text-[10px] text-muted-foreground">Clique no mapa para mais detalhes</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-border rounded-md p-3 text-center">
                    <span className="text-[10px] text-muted-foreground block mb-1">Nível Enchimento</span>
                    <span className={`text-2xl font-bold ${getFillTextColor(selected.fill)}`}>{selected.fill}%</span>
                    <div className="w-full h-2 rounded-full bg-muted mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${getFillColor(selected.fill)}`} style={{ width: `${selected.fill}%` }} />
                    </div>
                  </div>
                  <div className="border border-border rounded-md p-3 text-center">
                    <span className="text-[10px] text-muted-foreground block mb-1">Bateria</span>
                    <span className={`text-2xl font-bold ${selected.battery <= 20 ? "text-destructive" : selected.battery <= 50 ? "text-warning" : "text-success"}`}>{selected.battery}%</span>
                    <div className="w-full h-2 rounded-full bg-muted mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${selected.battery <= 20 ? "bg-destructive" : selected.battery <= 50 ? "bg-warning" : "bg-success"}`} style={{ width: `${selected.battery}%` }} />
                    </div>
                  </div>
                </div>
                <div className="border border-border rounded-md divide-y divide-border text-xs">
                  {[
                    { label: "Zona", value: selected.zone, icon: MapPin },
                    { label: "Tipo", value: selected.type, icon: ThermometerSun },
                    { label: "Modelo", value: selected.model, icon: Signal },
                    { label: "Coordenadas", value: `${selected.lat}, ${selected.lng}`, icon: MapPin },
                    { label: "Instalado em", value: selected.installedAt, icon: Calendar },
                  ].map(p => (
                    <div key={p.label} className="flex items-center gap-3 px-3 py-2.5">
                      <p.icon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="text-muted-foreground w-24">{p.label}</span>
                      <span className="text-foreground font-medium">{p.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </>
  );
}
