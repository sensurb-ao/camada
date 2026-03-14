import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { Route, Clock, CheckCircle2, AlertTriangle, MapPin } from "lucide-react";

const rotas = [
  { id: "Rota 1", zona: "Ingombota", equipa: "Delta", status: "concluída", inicio: "06:00", fim: "07:45", pontos: 24 },
  { id: "Rota 3", zona: "Maianga", equipa: "Alpha", status: "em andamento", inicio: "06:30", fim: "—", pontos: 18 },
  { id: "Rota 5", zona: "Sambizanga", equipa: "Echo", status: "em andamento", inicio: "07:00", fim: "—", pontos: 22 },
  { id: "Rota 7", zona: "Rangel", equipa: "Bravo", status: "em andamento", inicio: "06:15", fim: "—", pontos: 20 },
  { id: "Rota 9", zona: "Cazenga", equipa: "Echo", status: "atrasada", inicio: "07:30", fim: "—", pontos: 16 },
  { id: "Rota 12", zona: "Viana", equipa: "Charlie", status: "atrasada", inicio: "08:00", fim: "—", pontos: 14 },
  { id: "Rota 2", zona: "Ingombota", equipa: "Alpha", status: "pendente", inicio: "14:00", fim: "—", pontos: 20 },
  { id: "Rota 8", zona: "Maianga", equipa: "Bravo", status: "pendente", inicio: "14:30", fim: "—", pontos: 18 },
];

const statusStyle: Record<string, { color: string; icon: React.ElementType }> = {
  "concluída": { color: "bg-success/10 text-success", icon: CheckCircle2 },
  "em andamento": { color: "bg-info/10 text-info", icon: Route },
  "atrasada": { color: "bg-destructive/10 text-destructive", icon: AlertTriangle },
  "pendente": { color: "bg-muted text-muted-foreground", icon: Clock },
};

export default function RotasPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-foreground">Gestão de Rotas</h1>
              <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                + Nova Rota
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Total Hoje", value: rotas.length, color: "text-foreground" },
                { label: "Concluídas", value: rotas.filter(r => r.status === "concluída").length, color: "text-success" },
                { label: "Em Andamento", value: rotas.filter(r => r.status === "em andamento").length, color: "text-info" },
                { label: "Atrasadas", value: rotas.filter(r => r.status === "atrasada").length, color: "text-destructive" },
              ].map(s => (
                <div key={s.label} className="status-strip">
                  <div>
                    <div className={`text-lg font-semibold leading-none ${s.color}`}>{s.value}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-border rounded-md bg-card overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="text-left font-medium px-4 py-2.5">Rota</th>
                    <th className="text-left font-medium px-3 py-2.5">Zona</th>
                    <th className="text-left font-medium px-3 py-2.5">Equipa</th>
                    <th className="text-center font-medium px-3 py-2.5">Pontos</th>
                    <th className="text-center font-medium px-3 py-2.5">Início</th>
                    <th className="text-center font-medium px-3 py-2.5">Fim</th>
                    <th className="text-center font-medium px-3 py-2.5">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {rotas.map(r => {
                    const cfg = statusStyle[r.status];
                    const Icon = cfg.icon;
                    return (
                      <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                        <td className="px-4 py-2.5 font-medium text-foreground">{r.id}</td>
                        <td className="px-3 py-2.5 text-foreground">{r.zona}</td>
                        <td className="px-3 py-2.5 text-foreground">{r.equipa}</td>
                        <td className="text-center px-3 py-2.5">{r.pontos}</td>
                        <td className="text-center px-3 py-2.5">{r.inicio}</td>
                        <td className="text-center px-3 py-2.5">{r.fim}</td>
                        <td className="text-center px-3 py-2.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
                            <Icon className="h-3 w-3" />
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
