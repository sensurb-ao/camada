import { CheckCircle2, Clock, Truck, AlertTriangle, Route, PauseCircle } from "lucide-react";

const metrics = [
  { label: "Recolhas Programadas", value: 148, icon: Clock, color: "text-info", bg: "bg-info/10" },
  { label: "Recolhas Concluídas", value: 107, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
  { label: "Rotas em Andamento", value: 8, icon: Route, color: "text-info", bg: "bg-info/10" },
  { label: "Rotas Atrasadas", value: 2, icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  { label: "Camiões Activos", value: 12, icon: Truck, color: "text-success", bg: "bg-success/10" },
  { label: "Camiões Parados", value: 3, icon: PauseCircle, color: "text-warning", bg: "bg-warning/10" },
];

export function OperationalStatus() {
  const completionPct = Math.round((107 / 148) * 100);

  return (
    <div className="space-y-4">
      {/* Status strips */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="status-strip">
            <div className={`p-1.5 rounded ${m.bg}`}>
              <m.icon className={`h-4 w-4 ${m.color}`} />
            </div>
            <div className="min-w-0">
              <div className="text-lg font-semibold text-foreground leading-none">{m.value}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{m.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Daily progress */}
      <div className="status-strip flex-col !items-start">
        <div className="flex w-full items-center justify-between">
          <span className="text-sm font-medium text-foreground">Recolhas de Hoje</span>
          <span className="text-sm font-semibold text-foreground">{completionPct}% concluídas</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-muted mt-2 overflow-hidden">
          <div
            className="h-full rounded-full bg-success transition-all duration-500"
            style={{ width: `${completionPct}%` }}
          />
        </div>
        <div className="flex w-full justify-between text-[11px] text-muted-foreground mt-1">
          <span>107 de 148 recolhas</span>
          <span>Meta: 95%</span>
        </div>
      </div>
    </div>
  );
}
