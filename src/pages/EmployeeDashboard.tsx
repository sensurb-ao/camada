import { Activity, AlertTriangle, MapPinned, TimerReset } from "lucide-react";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { ContainerMap } from "@/components/dashboard/ContainerMap";
import { SensorStatusPanel } from "@/components/dashboard/SensorStatusPanel";
import { WasteAnalytics } from "@/components/dashboard/WasteAnalytics";
import { Card, CardContent } from "@/components/ui/card";

const monitoringHighlights = [
  {
    label: "Sensores Activos",
    value: "11/12",
    icon: Activity,
    tone: "text-success",
    surface: "bg-success/10",
  },
  {
    label: "Alertas Críticos",
    value: "3",
    icon: AlertTriangle,
    tone: "text-destructive",
    surface: "bg-destructive/10",
  },
  {
    label: "Rotas Sob Vigia",
    value: "5",
    icon: MapPinned,
    tone: "text-info",
    surface: "bg-info/10",
  },
  {
    label: "Próxima Janela",
    value: "45 min",
    icon: TimerReset,
    tone: "text-warning",
    surface: "bg-warning/10",
  },
];

export default function EmployeeDashboard() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Monitoramento Operacional</h1>
        <p className="text-sm text-muted-foreground">
          Vista dedicada ao acompanhamento de sensores, recolhas prioritárias e alertas do turno.
        </p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {monitoringHighlights.map((item) => (
          <Card key={item.label} className="border-border/50">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.surface}`}>
                <item.icon className={`h-4 w-4 ${item.tone}`} />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-bold text-foreground leading-none">{item.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{item.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-4">
        <div className="2xl:col-span-2">
          <ContainerMap />
        </div>
        <SensorStatusPanel />
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-4">
        <div className="2xl:col-span-2">
          <AlertsFeed />
        </div>
        <WasteAnalytics />
      </div>
    </div>
  );
}