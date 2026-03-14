import { Activity, AlertTriangle, Flame, WifiOff } from "lucide-react";
import { GaugeCard } from "./GaugeCard";

// Mock aggregated data
const stats = {
  avgOccupancy: 62,
  critical: 14,    // >90%
  almostFull: 28,  // >70%
  offline: 8,
};

export function StatusGauges() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <GaugeCard
        label="Ocupação Média"
        value={stats.avgOccupancy}
        subtitle="Nível médio da cidade"
        color="text-warning"
        strokeColor="hsl(var(--warning))"
        icon={<Activity className="h-3.5 w-3.5" />}
      />
      <GaugeCard
        label="Críticos"
        value={stats.critical}
        subtitle="Contentores acima de 90%"
        color="text-destructive"
        strokeColor="hsl(var(--destructive))"
        icon={<Flame className="h-3.5 w-3.5" />}
      />
      <GaugeCard
        label="Quase Cheios"
        value={stats.almostFull}
        subtitle="Contentores acima de 70%"
        color="text-orange"
        strokeColor="hsl(var(--orange))"
        icon={<AlertTriangle className="h-3.5 w-3.5" />}
      />
      <GaugeCard
        label="Sensores Offline"
        value={stats.offline}
        subtitle="Sem dados há +2 horas"
        color="text-muted-foreground"
        strokeColor="hsl(var(--muted-foreground))"
        icon={<WifiOff className="h-3.5 w-3.5" />}
      />
    </div>
  );
}
