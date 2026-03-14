import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { FileBarChart, Download, Calendar } from "lucide-react";

const reports = [
  { name: "Relatório Diário de Recolhas", type: "Operacional", date: "14/03/2026", size: "2.4 MB" },
  { name: "Performance das Equipas — Semanal", type: "Performance", date: "10/03/2026", size: "1.8 MB" },
  { name: "Análise de Incidentes — Março", type: "Incidentes", date: "01/03/2026", size: "3.1 MB" },
  { name: "Volume por Zona — Fevereiro", type: "Analítico", date: "28/02/2026", size: "4.2 MB" },
  { name: "Eficiência de Rotas — Semanal", type: "Operacional", date: "07/03/2026", size: "1.5 MB" },
  { name: "Manutenção da Frota — Mensal", type: "Frota", date: "01/03/2026", size: "2.7 MB" },
];

const typeColor: Record<string, string> = {
  Operacional: "bg-info/10 text-info",
  Performance: "bg-success/10 text-success",
  Incidentes: "bg-destructive/10 text-destructive",
  "Analítico": "bg-warning/10 text-warning",
  Frota: "bg-primary/10 text-primary",
};

export default function RelatoriosPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-foreground">Relatórios</h1>
              <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                + Gerar Relatório
              </button>
            </div>

            <div className="border border-border rounded-md bg-card divide-y divide-border">
              {reports.map((r, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
                  <div className="p-1.5 rounded bg-primary/10 shrink-0">
                    <FileBarChart className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-foreground">{r.name}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${typeColor[r.type]}`}>{r.type}</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{r.date}</span>
                      <span className="text-[10px] text-muted-foreground">{r.size}</span>
                    </div>
                  </div>
                  <button className="p-1.5 rounded-md hover:bg-muted transition-colors shrink-0">
                    <Download className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
