import { StatusGauges } from "@/components/dashboard/StatusGauges";
import { ContainerMap } from "@/components/dashboard/ContainerMap";
import { CollectionPriorities } from "@/components/dashboard/CollectionPriorities";
import { WasteAnalytics } from "@/components/dashboard/WasteAnalytics";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Truck, Route, CheckCircle } from "lucide-react";

const operationStats = [
  { label: "Equipas Activas", value: "6/8", icon: Users, color: "text-info", bg: "bg-info/10" },
  { label: "Camiões em Rota", value: "12/15", icon: Truck, color: "text-success", bg: "bg-success/10" },
  { label: "Rotas Concluídas", value: "18/24", icon: Route, color: "text-warning", bg: "bg-warning/10" },
  { label: "Recolhas Hoje", value: "142", icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
];

const Index = () => {
  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Operations Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {operationStats.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-3 sm:p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.bg} shrink-0`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sensor Gauges */}
      <StatusGauges />

      {/* Map + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        <div className="lg:col-span-2">
          <ContainerMap />
        </div>
        <AlertsFeed />
      </div>

      {/* Priorities + Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        <div className="lg:col-span-2">
          <CollectionPriorities />
        </div>
        <WasteAnalytics />
      </div>
    </div>
  );
};

export default Index;
