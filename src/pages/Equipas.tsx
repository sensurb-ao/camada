import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { Users, TrendingUp, TrendingDown, Minus } from "lucide-react";

const teams = [
  { name: "Equipa Alpha", members: 6, routes: 6, avgTime: "1h 12m", efficiency: 94, delays: 0, trend: "up", leader: "João Silva" },
  { name: "Equipa Bravo", members: 5, routes: 5, avgTime: "1h 28m", efficiency: 87, delays: 1, trend: "stable", leader: "Maria Santos" },
  { name: "Equipa Charlie", members: 5, routes: 4, avgTime: "1h 45m", efficiency: 72, delays: 3, trend: "down", leader: "Pedro Costa" },
  { name: "Equipa Delta", members: 6, routes: 5, avgTime: "1h 18m", efficiency: 91, delays: 0, trend: "up", leader: "Ana Mendes" },
  { name: "Equipa Echo", members: 4, routes: 3, avgTime: "1h 52m", efficiency: 68, delays: 2, trend: "down", leader: "Carlos Neto" },
];

const trendIcons = {
  up: <TrendingUp className="h-4 w-4 text-success" />,
  down: <TrendingDown className="h-4 w-4 text-destructive" />,
  stable: <Minus className="h-4 w-4 text-muted-foreground" />,
};

function effColor(v: number) {
  if (v >= 90) return "text-success";
  if (v >= 75) return "text-warning";
  return "text-destructive";
}

function effBg(v: number) {
  if (v >= 90) return "bg-success";
  if (v >= 75) return "bg-warning";
  return "bg-destructive";
}

export default function EquipasPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold text-foreground">Gestão de Equipas</h1>
              <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                + Nova Equipa
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {teams.map(t => (
                <div key={t.name} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-primary/10">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{t.name}</div>
                        <div className="text-[11px] text-muted-foreground">Líder: {t.leader}</div>
                      </div>
                    </div>
                    {trendIcons[t.trend as keyof typeof trendIcons]}
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-muted-foreground"><span>Membros</span><span className="text-foreground font-medium">{t.members}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Rotas Hoje</span><span className="text-foreground font-medium">{t.routes}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Tempo Médio</span><span className="text-foreground font-medium">{t.avgTime}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>Atrasos</span><span className={t.delays > 0 ? "text-destructive font-medium" : "text-success font-medium"}>{t.delays}</span></div>
                    <div className="flex justify-between items-center text-muted-foreground">
                      <span>Eficiência</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div className={`h-full rounded-full ${effBg(t.efficiency)}`} style={{ width: `${t.efficiency}%` }} />
                        </div>
                        <span className={`font-semibold ${effColor(t.efficiency)}`}>{t.efficiency}%</span>
                      </div>
                    </div>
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
