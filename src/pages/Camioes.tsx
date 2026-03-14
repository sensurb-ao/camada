import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { Truck, Wrench, PauseCircle, AlertTriangle, Fuel } from "lucide-react";

const trucks = [
  { id: "CM-01", plate: "LD-42-AB", status: "operation", route: "Rota 3", team: "Alpha", load: 65, fuel: 72, km: 12450 },
  { id: "CM-02", plate: "LD-18-CD", status: "operation", route: "Rota 1", team: "Delta", load: 80, fuel: 55, km: 23100 },
  { id: "CM-03", plate: "LD-55-EF", status: "stopped", route: "—", team: "—", load: 0, fuel: 90, km: 18700 },
  { id: "CM-04", plate: "LD-33-GH", status: "operation", route: "Rota 7", team: "Bravo", load: 45, fuel: 68, km: 9800 },
  { id: "CM-07", plate: "LD-71-IJ", status: "delayed", route: "Rota 12", team: "Charlie", load: 55, fuel: 40, km: 31200 },
  { id: "CM-09", plate: "LD-29-KL", status: "operation", route: "Rota 5", team: "Echo", load: 30, fuel: 82, km: 7600 },
  { id: "CM-11", plate: "LD-66-MN", status: "maintenance", route: "—", team: "—", load: 0, fuel: 15, km: 42300 },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  operation: { label: "Em Operação", color: "bg-success/10 text-success", icon: Truck },
  delayed: { label: "Atrasado", color: "bg-warning/10 text-warning", icon: AlertTriangle },
  maintenance: { label: "Manutenção", color: "bg-info/10 text-info", icon: Wrench },
  stopped: { label: "Parado", color: "bg-muted text-muted-foreground", icon: PauseCircle },
};

export default function CamioesPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-foreground">Gestão de Camiões</h1>
              <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                + Registar Camião
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(statusConfig).map(([key, cfg]) => {
                const count = trucks.filter(t => t.status === key).length;
                const Icon = cfg.icon;
                return (
                  <div key={key} className="status-strip">
                    <div className={`p-1.5 rounded ${cfg.color}`}><Icon className="h-4 w-4" /></div>
                    <div>
                      <div className="text-lg font-semibold text-foreground leading-none">{count}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{cfg.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {trucks.map(t => {
                const cfg = statusConfig[t.status];
                const Icon = cfg.icon;
                return (
                  <div key={t.id} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded ${cfg.color}`}><Icon className="h-4 w-4" /></div>
                        <div>
                          <span className="text-sm font-semibold text-foreground">{t.id}</span>
                          <span className="text-[11px] text-muted-foreground ml-2">{t.plate}</span>
                        </div>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex justify-between"><span>Rota</span><span className="text-foreground">{t.route}</span></div>
                      <div className="flex justify-between"><span>Equipa</span><span className="text-foreground">{t.team}</span></div>
                      <div className="flex justify-between items-center">
                        <span>Carga</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-success" style={{ width: `${t.load}%` }} />
                          </div>
                          <span className="text-foreground w-7 text-right">{t.load}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Combustível</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className={`h-full rounded-full ${t.fuel > 30 ? 'bg-info' : 'bg-destructive'}`} style={{ width: `${t.fuel}%` }} />
                          </div>
                          <span className="text-foreground w-7 text-right">{t.fuel}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between"><span>Quilometragem</span><span className="text-foreground">{t.km.toLocaleString()} km</span></div>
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
