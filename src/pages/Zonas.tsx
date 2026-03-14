import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { MapPin } from "lucide-react";

const zonas = [
  { name: "Ingombota", routes: 4, teams: 2, volume: 245, incidents: 1, status: "normal" },
  { name: "Maianga", routes: 3, teams: 2, volume: 198, incidents: 0, status: "normal" },
  { name: "Rangel", routes: 3, teams: 1, volume: 176, incidents: 2, status: "atenção" },
  { name: "Sambizanga", routes: 2, teams: 1, volume: 152, incidents: 0, status: "normal" },
  { name: "Cazenga", routes: 2, teams: 1, volume: 134, incidents: 1, status: "atenção" },
  { name: "Viana", routes: 2, teams: 1, volume: 98, incidents: 3, status: "crítica" },
];

const statusStyle: Record<string, string> = {
  normal: "bg-success/10 text-success",
  "atenção": "bg-warning/10 text-warning",
  "crítica": "bg-destructive/10 text-destructive",
};

export default function ZonasPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <h1 className="text-lg font-semibold text-foreground">Gestão de Zonas</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {zonas.map(z => (
                <div key={z.name} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-info/10"><MapPin className="h-4 w-4 text-info" /></div>
                      <span className="text-sm font-semibold text-foreground">{z.name}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusStyle[z.status]}`}>{z.status}</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex justify-between"><span>Rotas</span><span className="text-foreground font-medium">{z.routes}</span></div>
                    <div className="flex justify-between"><span>Equipas</span><span className="text-foreground font-medium">{z.teams}</span></div>
                    <div className="flex justify-between"><span>Volume (ton)</span><span className="text-foreground font-medium">{z.volume}</span></div>
                    <div className="flex justify-between"><span>Incidentes</span><span className={z.incidents > 0 ? "text-destructive font-medium" : "text-success font-medium"}>{z.incidents}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
