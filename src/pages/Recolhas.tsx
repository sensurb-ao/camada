import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { PackageCheck, Clock, CheckCircle2, XCircle } from "lucide-react";

const recolhas = [
  { id: "REC-001", zona: "Ingombota", rota: "Rota 1", equipa: "Delta", hora: "06:15", status: "concluída", volume: "3.2 ton" },
  { id: "REC-002", zona: "Ingombota", rota: "Rota 1", equipa: "Delta", hora: "06:32", status: "concluída", volume: "2.8 ton" },
  { id: "REC-003", zona: "Maianga", rota: "Rota 3", equipa: "Alpha", hora: "06:45", status: "concluída", volume: "4.1 ton" },
  { id: "REC-004", zona: "Maianga", rota: "Rota 3", equipa: "Alpha", hora: "07:10", status: "em andamento", volume: "—" },
  { id: "REC-005", zona: "Rangel", rota: "Rota 7", equipa: "Bravo", hora: "07:20", status: "em andamento", volume: "—" },
  { id: "REC-006", zona: "Sambizanga", rota: "Rota 5", equipa: "Echo", hora: "07:35", status: "pendente", volume: "—" },
  { id: "REC-007", zona: "Cazenga", rota: "Rota 9", equipa: "Echo", hora: "08:00", status: "não realizada", volume: "—" },
  { id: "REC-008", zona: "Viana", rota: "Rota 12", equipa: "Charlie", hora: "08:15", status: "pendente", volume: "—" },
];

const statusStyle: Record<string, { color: string; icon: React.ElementType }> = {
  "concluída": { color: "bg-success/10 text-success", icon: CheckCircle2 },
  "em andamento": { color: "bg-info/10 text-info", icon: PackageCheck },
  "pendente": { color: "bg-muted text-muted-foreground", icon: Clock },
  "não realizada": { color: "bg-destructive/10 text-destructive", icon: XCircle },
};

export default function RecolhasPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <h1 className="text-lg font-semibold text-foreground">Recolhas</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Total", value: recolhas.length, color: "text-foreground" },
                { label: "Concluídas", value: recolhas.filter(r => r.status === "concluída").length, color: "text-success" },
                { label: "Em Andamento", value: recolhas.filter(r => r.status === "em andamento").length, color: "text-info" },
                { label: "Não Realizadas", value: recolhas.filter(r => r.status === "não realizada").length, color: "text-destructive" },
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
                    <th className="text-left font-medium px-4 py-2.5">ID</th>
                    <th className="text-left font-medium px-3 py-2.5">Zona</th>
                    <th className="text-left font-medium px-3 py-2.5">Rota</th>
                    <th className="text-left font-medium px-3 py-2.5">Equipa</th>
                    <th className="text-center font-medium px-3 py-2.5">Hora</th>
                    <th className="text-center font-medium px-3 py-2.5">Volume</th>
                    <th className="text-center font-medium px-3 py-2.5">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {recolhas.map(r => {
                    const cfg = statusStyle[r.status];
                    const Icon = cfg.icon;
                    return (
                      <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                        <td className="px-4 py-2.5 font-medium text-foreground">{r.id}</td>
                        <td className="px-3 py-2.5">{r.zona}</td>
                        <td className="px-3 py-2.5">{r.rota}</td>
                        <td className="px-3 py-2.5">{r.equipa}</td>
                        <td className="text-center px-3 py-2.5">{r.hora}</td>
                        <td className="text-center px-3 py-2.5">{r.volume}</td>
                        <td className="text-center px-3 py-2.5">
                          <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
                            <Icon className="h-3 w-3" />{r.status}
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
