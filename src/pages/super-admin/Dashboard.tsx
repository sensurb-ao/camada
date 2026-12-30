import {
  Building2,
  Users,
  Signal,
  TrendingUp,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Tenant } from "@/types/auth";

const globalStats = [
  {
    label: "Total de Tenants",
    value: "12",
    change: "+2 este mês",
    trend: "up" as const,
    icon: Building2,
    color: "text-info",
    bg: "bg-info/10",
  },
  {
    label: "Utilizadores Activos",
    value: "148",
    change: "+18 este mês",
    trend: "up" as const,
    icon: Users,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    label: "Sensores na Plataforma",
    value: "1.240",
    change: "+86 esta semana",
    trend: "up" as const,
    icon: Signal,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    label: "Incidentes Globais",
    value: "7",
    change: "-3 vs semana passada",
    trend: "down" as const,
    icon: AlertTriangle,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
];

const recentTenants: Tenant[] = [
  { id: "t-001", name: "LuandaLimpa, Lda.", status: "activo", plan: "Empresarial", usersCount: 24, sensorsCount: 180, createdAt: "2024-01-15", adminEmail: "admin@luandalimpa.ao" },
  { id: "t-002", name: "EcoRecolha Angola", status: "activo", plan: "Profissional", usersCount: 12, sensorsCount: 95, createdAt: "2024-03-20", adminEmail: "admin@ecorecolha.ao" },
  { id: "t-003", name: "CleanCity Benguela", status: "pendente", plan: "Base", usersCount: 0, sensorsCount: 0, createdAt: "2025-03-28", adminEmail: "info@cleancity.ao" },
  { id: "t-004", name: "VerdeAngola, SA", status: "suspenso", plan: "Profissional", usersCount: 8, sensorsCount: 42, createdAt: "2024-06-10", adminEmail: "admin@verdeangola.ao" },
  { id: "t-005", name: "WasteControl Lobito", status: "activo", plan: "Empresarial", usersCount: 18, sensorsCount: 156, createdAt: "2024-02-05", adminEmail: "admin@wastecontrol.ao" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-success/15 text-success" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning" },
  suspenso: { label: "Suspenso", className: "bg-destructive/15 text-destructive" },
  cancelado: { label: "Cancelado", className: "bg-muted text-muted-foreground" },
};

const platformActivity = [
  { action: "Novo tenant registado", target: "CleanCity Benguela", time: "2h atrás", icon: Building2 },
  { action: "Utilizador criado", target: "João Silva - LuandaLimpa", time: "4h atrás", icon: Users },
  { action: "Tenant suspenso", target: "VerdeAngola, SA", time: "1d atrás", icon: AlertTriangle },
  { action: "Plano atualizado", target: "EcoRecolha Angola → Profissional", time: "2d atrás", icon: TrendingUp },
  { action: "Sensor provisionado", target: "Lote #45 - WasteControl", time: "3d atrás", icon: Signal },
];

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground">Visão Geral da Plataforma</h1>
        <p className="text-xs text-muted-foreground">
          Monitorização global de todos os tenants e métricas do sistema
        </p>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {globalStats.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className={`flex items-center gap-0.5 text-[10px] font-medium ${stat.trend === "up" ? "text-success" : "text-destructive"}`}>
                  {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Tenants */}
        <div className="lg:col-span-2">
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Building2 className="h-4 w-4 text-info" />
                Tenants Recentes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="text-left px-4 py-2.5 font-medium">Empresa</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Plano</th>
                      <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Utilizadores</th>
                      <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Sensores</th>
                      <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTenants.map((t) => (
                      <tr key={t.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2.5">
                          <p className="font-medium text-foreground">{t.name}</p>
                          <p className="text-[10px] text-muted-foreground">{t.adminEmail}</p>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">{t.plan}</td>
                        <td className="px-4 py-2.5 text-center hidden md:table-cell">{t.usersCount}</td>
                        <td className="px-4 py-2.5 text-center hidden md:table-cell">{t.sensorsCount}</td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[t.status]?.className}`}>
                            {statusConfig[t.status]?.label}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Platform Activity */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4 text-success" />
              Actividade da Plataforma
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {platformActivity.map((act, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3">
                  <div className="p-1.5 rounded-md bg-muted mt-0.5 shrink-0">
                    <act.icon className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground">{act.action}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{act.target}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
