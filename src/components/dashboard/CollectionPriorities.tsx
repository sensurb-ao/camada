import { ArrowUp, Clock, MapPin, TrendingUp } from "lucide-react";

interface PriorityItem {
  id: string;
  zone: string;
  location: string;
  fill: number;
  prediction: string;
  lastCollection: string;
  trend: "fast" | "normal" | "slow";
  priority: 1 | 2 | 3;
}

const priorities: PriorityItem[] = [
  { id: "C-008", zone: "Sambizanga", location: "Rua da Missão, 45", fill: 95, prediction: "30min", lastCollection: "16h", trend: "fast", priority: 1 },
  { id: "C-003", zone: "Maianga", location: "Av. Hoji Ya Henda, 12", fill: 92, prediction: "1h", lastCollection: "14h", trend: "fast", priority: 1 },
  { id: "C-014", zone: "Cazenga", location: "Rua do Mercado, 8", fill: 91, prediction: "45min", lastCollection: "15h", trend: "fast", priority: 1 },
  { id: "C-007", zone: "Sambizanga", location: "Largo 1º Maio, 3", fill: 88, prediction: "3h", lastCollection: "12h", trend: "normal", priority: 2 },
  { id: "C-012", zone: "Ingombota", location: "Rua Rainha Ginga, 22", fill: 82, prediction: "4h", lastCollection: "11h", trend: "normal", priority: 2 },
  { id: "C-004", zone: "Maianga", location: "Rua Ndunduma, 67", fill: 78, prediction: "5h", lastCollection: "10h", trend: "slow", priority: 3 },
];

function getPriorityStyle(p: number) {
  if (p === 1) return { bg: "bg-destructive/10", text: "text-destructive", badge: "URGENTE" };
  if (p === 2) return { bg: "bg-orange/10", text: "text-orange", badge: "ALTO" };
  return { bg: "bg-warning/10", text: "text-warning", badge: "MÉDIO" };
}

function getFillColor(fill: number) {
  if (fill >= 90) return "bg-destructive";
  if (fill >= 70) return "bg-orange";
  return "bg-warning";
}

export function CollectionPriorities() {
  return (
    <div className="border border-border rounded-md bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Prioridades de Recolha</h3>
        <span className="text-[11px] text-muted-foreground">{priorities.length} contentores</span>
      </div>

      <div className="divide-y divide-border max-h-[380px] overflow-y-auto">
        {priorities.map((item) => {
          const style = getPriorityStyle(item.priority);
          return (
            <div key={item.id} className="px-4 py-3 hover:bg-muted/30 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-foreground">{item.id}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${style.bg} ${style.text}`}>
                      {style.badge}
                    </span>
                    {item.trend === "fast" && (
                      <TrendingUp className="h-3 w-3 text-destructive" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{item.location} · {item.zone}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className={`text-sm font-bold ${style.text}`}>{item.fill}%</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full ${getFillColor(item.fill)} transition-all`} style={{ width: `${item.fill}%` }} />
              </div>

              {/* Meta info */}
              <div className="flex items-center gap-4 mt-2 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-2.5 w-2.5" />
                  Cheio em {item.prediction}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-2.5 w-2.5" />
                  Última recolha: {item.lastCollection}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
