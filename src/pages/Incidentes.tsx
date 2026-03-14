import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { AlertTriangle, Ban, Trash2, Wrench, Clock, CheckCircle2 } from "lucide-react";

const incidents = [
  { id: "INC-001", type: "Recolha não realizada", icon: Ban, location: "Rua da Missão, Ingombota", team: "Charlie", priority: "alta", time: "08:45", status: "aberto" },
  { id: "INC-002", type: "Contentor cheio", icon: Trash2, location: "Av. Hoji ya Henda, Maianga", team: "Bravo", priority: "média", time: "09:12", status: "em resolução" },
  { id: "INC-003", type: "Avaria do camião", icon: Wrench, location: "CM-11, Rota 9", team: "Echo", priority: "alta", time: "10:30", status: "aberto" },
  { id: "INC-004", type: "Acesso bloqueado", icon: AlertTriangle, location: "Largo do Kinaxixi", team: "Alpha", priority: "baixa", time: "11:05", status: "resolvido" },
  { id: "INC-005", type: "Contentor danificado", icon: Trash2, location: "Rua Amílcar Cabral, Rangel", team: "Bravo", priority: "média", time: "11:30", status: "aberto" },
  { id: "INC-006", type: "Recolha não realizada", icon: Ban, location: "Bairro Popular, Cazenga", team: "Echo", priority: "alta", time: "12:00", status: "aberto" },
];

const priorityStyle: Record<string, string> = {
  alta: "bg-destructive/10 text-destructive",
  "média": "bg-warning/10 text-warning",
  baixa: "bg-muted text-muted-foreground",
};

const statusStyle: Record<string, string> = {
  aberto: "bg-destructive/10 text-destructive",
  "em resolução": "bg-warning/10 text-warning",
  resolvido: "bg-success/10 text-success",
};

export default function IncidentesPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-foreground">Incidentes</h1>
              <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors">
                + Reportar Incidente
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Abertos", value: incidents.filter(i => i.status === "aberto").length, color: "text-destructive" },
                { label: "Em Resolução", value: incidents.filter(i => i.status === "em resolução").length, color: "text-warning" },
                { label: "Resolvidos", value: incidents.filter(i => i.status === "resolvido").length, color: "text-success" },
              ].map(s => (
                <div key={s.label} className="status-strip">
                  <div>
                    <div className={`text-lg font-semibold leading-none ${s.color}`}>{s.value}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-border rounded-md bg-card divide-y divide-border">
              {incidents.map(inc => {
                const Icon = inc.icon;
                return (
                  <div key={inc.id} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
                    <div className="p-1.5 rounded bg-destructive/10 mt-0.5 shrink-0">
                      <Icon className="h-4 w-4 text-destructive" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-foreground">{inc.id}</span>
                        <span className="text-xs font-medium text-foreground">{inc.type}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{inc.location}</div>
                      <div className="text-[11px] text-muted-foreground">Equipa {inc.team}</div>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${priorityStyle[inc.priority]}`}>{inc.priority}</span>
                      <br />
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${statusStyle[inc.status]}`}>{inc.status}</span>
                      <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground justify-end">
                        <Clock className="h-3 w-3" />{inc.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
