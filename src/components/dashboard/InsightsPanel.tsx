import { Lightbulb, TrendingUp, AlertTriangle, BarChart3 } from "lucide-react";

const insights = [
  {
    icon: TrendingUp,
    color: "text-warning",
    bg: "bg-warning/10",
    text: "Zona Ingombota teve aumento de 23% no volume de resíduos esta semana.",
  },
  {
    icon: AlertTriangle,
    color: "text-destructive",
    bg: "bg-destructive/10",
    text: "Rota 12 apresenta atrasos recorrentes — 4 ocorrências nos últimos 5 dias.",
  },
  {
    icon: BarChart3,
    color: "text-info",
    bg: "bg-info/10",
    text: "Equipa Alpha mantém eficiência acima de 90% há 3 semanas consecutivas.",
  },
  {
    icon: Lightbulb,
    color: "text-success",
    bg: "bg-success/10",
    text: "Previsão: volume de recolha no Rangel tende a reduzir 12% no fim de semana.",
  },
];

export function InsightsPanel() {
  return (
    <div className="border border-border rounded-md bg-card">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Lightbulb className="h-4 w-4 text-warning" />
        <h3 className="text-sm font-semibold text-foreground">Insights Inteligentes</h3>
      </div>
      <div className="divide-y divide-border">
        {insights.map((ins, i) => (
          <div key={i} className="flex items-start gap-3 px-4 py-3">
            <div className={`p-1.5 rounded ${ins.bg} mt-0.5 shrink-0`}>
              <ins.icon className={`h-3.5 w-3.5 ${ins.color}`} />
            </div>
            <p className="text-xs text-foreground leading-relaxed">{ins.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
