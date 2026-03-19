import { useState } from "react";
import { X } from "lucide-react";

interface Container {
  id: string;
  x: number;
  y: number;
  fill: number;
  status: "normal" | "attention" | "almost" | "critical" | "offline";
  zone: string;
  lastUpdate: string;
  lastCollection: string;
  prediction: string;
  history: number[];
}

const containers: Container[] = [
  { id: "C-001", x: 18, y: 28, fill: 35, status: "normal", zone: "Ingombota", lastUpdate: "2 min", lastCollection: "6h", prediction: "18h", history: [20, 25, 28, 32, 35] },
  { id: "C-002", x: 30, y: 38, fill: 58, status: "attention", zone: "Ingombota", lastUpdate: "3 min", lastCollection: "8h", prediction: "10h", history: [30, 38, 45, 52, 58] },
  { id: "C-003", x: 52, y: 18, fill: 92, status: "critical", zone: "Maianga", lastUpdate: "1 min", lastCollection: "14h", prediction: "1h", history: [60, 72, 80, 88, 92] },
  { id: "C-004", x: 60, y: 25, fill: 78, status: "almost", zone: "Maianga", lastUpdate: "4 min", lastCollection: "10h", prediction: "5h", history: [45, 55, 62, 70, 78] },
  { id: "C-005", x: 68, y: 50, fill: 45, status: "normal", zone: "Rangel", lastUpdate: "1 min", lastCollection: "4h", prediction: "20h", history: [15, 22, 30, 38, 45] },
  { id: "C-006", x: 75, y: 58, fill: 0, status: "offline", zone: "Rangel", lastUpdate: "3h", lastCollection: "—", prediction: "—", history: [44, 44, 44, 44, 44] },
  { id: "C-007", x: 14, y: 65, fill: 88, status: "almost", zone: "Sambizanga", lastUpdate: "2 min", lastCollection: "12h", prediction: "3h", history: [50, 62, 72, 80, 88] },
  { id: "C-008", x: 22, y: 72, fill: 95, status: "critical", zone: "Sambizanga", lastUpdate: "1 min", lastCollection: "16h", prediction: "30min", history: [65, 75, 82, 90, 95] },
  { id: "C-009", x: 80, y: 28, fill: 42, status: "normal", zone: "Cazenga", lastUpdate: "5 min", lastCollection: "5h", prediction: "16h", history: [18, 24, 30, 36, 42] },
  { id: "C-010", x: 85, y: 35, fill: 67, status: "attention", zone: "Cazenga", lastUpdate: "2 min", lastCollection: "9h", prediction: "8h", history: [35, 42, 50, 58, 67] },
  { id: "C-011", x: 42, y: 45, fill: 22, status: "normal", zone: "Maianga", lastUpdate: "3 min", lastCollection: "3h", prediction: "24h", history: [8, 12, 15, 18, 22] },
  { id: "C-012", x: 35, y: 60, fill: 82, status: "almost", zone: "Ingombota", lastUpdate: "1 min", lastCollection: "11h", prediction: "4h", history: [48, 58, 66, 75, 82] },
  { id: "C-013", x: 48, y: 70, fill: 55, status: "attention", zone: "Sambizanga", lastUpdate: "6 min", lastCollection: "7h", prediction: "12h", history: [25, 32, 40, 48, 55] },
  { id: "C-014", x: 90, y: 55, fill: 91, status: "critical", zone: "Cazenga", lastUpdate: "1 min", lastCollection: "15h", prediction: "45min", history: [58, 68, 78, 85, 91] },
];

const zones = [
  { name: "Ingombota", x: 12, y: 22, w: 24, h: 22 },
  { name: "Maianga", x: 44, y: 10, w: 24, h: 22 },
  { name: "Rangel", x: 60, y: 42, w: 24, h: 24 },
  { name: "Sambizanga", x: 8, y: 58, w: 22, h: 22 },
  { name: "Cazenga", x: 72, y: 20, w: 22, h: 22 },
];

function getFillColor(status: string) {
  switch (status) {
    case "normal": return "bg-success";
    case "attention": return "bg-warning";
    case "almost": return "bg-orange";
    case "critical": return "bg-destructive";
    case "offline": return "bg-muted-foreground";
    default: return "bg-muted-foreground";
  }
}

function getFillStroke(status: string) {
  switch (status) {
    case "normal": return "hsl(var(--success))";
    case "attention": return "hsl(var(--warning))";
    case "almost": return "hsl(var(--orange))";
    case "critical": return "hsl(var(--destructive))";
    case "offline": return "hsl(var(--muted-foreground))";
    default: return "hsl(var(--muted-foreground))";
  }
}

export function ContainerMap() {
  const [selected, setSelected] = useState<Container | null>(null);

  const legend = [
    { label: "<50%", color: "bg-success" },
    { label: "50-70%", color: "bg-warning" },
    { label: "70-90%", color: "bg-orange" },
    { label: ">90%", color: "bg-destructive" },
    { label: "Offline", color: "bg-muted-foreground" },
  ];

  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 border-b border-border gap-2">
        <h3 className="text-sm font-semibold text-foreground">Mapa de Contentores — Luanda</h3>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-muted-foreground">
          {legend.map((l) => (
            <span key={l.label} className="flex items-center gap-1">
              <span className={`h-2 w-2 rounded-full ${l.color}`} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative w-full" style={{ paddingBottom: "50%" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-muted/60 to-muted">
          {/* Grid */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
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
              className="absolute border border-info/15 bg-info/5 rounded"
              style={{ left: `${z.x}%`, top: `${z.y}%`, width: `${z.w}%`, height: `${z.h}%` }}
            >
              <span className="absolute top-0.5 left-1 text-[8px] sm:text-[9px] font-medium text-info/50 truncate max-w-full">{z.name}</span>
            </div>
          ))}

          {/* Container points */}
          {containers.map((c) => (
            <button
              key={c.id}
              className="absolute group cursor-pointer"
              style={{ left: `${c.x}%`, top: `${c.y}%`, transform: "translate(-50%, -50%)" }}
              onClick={() => setSelected(c)}
            >
              <div className="relative">
                {c.status === "critical" && (
                  <span className={`absolute -inset-1 rounded-full bg-destructive animate-ping opacity-30`} />
                )}
                <div className={`relative h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full ${getFillColor(c.status)} border-2 border-card shadow-sm transition-transform group-hover:scale-150`} />
              </div>
              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-foreground/90 text-primary-foreground text-[9px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 hidden sm:block">
                {c.id} · {c.fill}%
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-44 sm:w-56 bg-card border border-border rounded-md shadow-lg z-20 overflow-hidden max-h-[90%] overflow-y-auto">
            <div className="flex items-center justify-between px-2.5 sm:px-3 py-2 border-b border-border">
              <span className="text-[11px] font-semibold text-foreground truncate">{selected.id} — {selected.zone}</span>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground shrink-0 ml-1">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="p-2.5 sm:p-3 space-y-2">
              {/* Fill level */}
              <div>
                <div className="flex justify-between text-[10px] sm:text-[11px] mb-1">
                  <span className="text-muted-foreground">Nível de enchimento</span>
                  <span className="font-semibold" style={{ color: getFillStroke(selected.status) }}>{selected.fill}%</span>
                </div>
                <div className="h-1.5 sm:h-2 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full rounded-full ${getFillColor(selected.status)} transition-all`} style={{ width: `${selected.fill}%` }} />
                </div>
              </div>
              {/* Mini history chart */}
              <div>
                <span className="text-[9px] sm:text-[10px] text-muted-foreground">Evolução recente</span>
                <div className="flex items-end gap-1 h-6 sm:h-8 mt-1">
                  {selected.history.map((v, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${v}%`, backgroundColor: getFillStroke(selected.status), opacity: 0.4 + (i * 0.15) }} />
                  ))}
                </div>
              </div>
              {/* Info rows */}
              <div className="space-y-1 text-[10px] sm:text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Última leitura</span>
                  <span className="text-foreground">{selected.lastUpdate} atrás</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Última recolha</span>
                  <span className="text-foreground">{selected.lastCollection} atrás</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Previsão p/ cheio</span>
                  <span className="font-medium" style={{ color: getFillStroke(selected.status) }}>{selected.prediction}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
