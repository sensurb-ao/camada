import { TrendingUp, TrendingDown, Target, Award, Users, Truck, Clock, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const kpis = [
  { label: "Eficiência Geral", value: "87%", change: "+3.2%", trend: "up", icon: Target, color: "text-success", surface: "bg-success/10" },
  { label: "Recolhas/Dia", value: "142", change: "+12", trend: "up", icon: BarChart3, color: "text-info", surface: "bg-info/10" },
  { label: "Tempo Médio/Rota", value: "1h 24m", change: "-8 min", trend: "up", icon: Clock, color: "text-warning", surface: "bg-warning/10" },
  { label: "Taxa de Incidentes", value: "4.2%", change: "-0.8%", trend: "up", icon: Award, color: "text-success", surface: "bg-success/10" },
];

const teamPerformance = [
  { name: "Alpha", recolhas: 32, eficiencia: 94, incidentes: 0, tempo: "1h 12m" },
  { name: "Bravo", recolhas: 28, eficiencia: 87, incidentes: 1, tempo: "1h 28m" },
  { name: "Charlie", recolhas: 22, eficiencia: 72, incidentes: 3, tempo: "1h 45m" },
  { name: "Delta", recolhas: 30, eficiencia: 91, incidentes: 0, tempo: "1h 18m" },
  { name: "Echo", recolhas: 18, eficiencia: 68, incidentes: 2, tempo: "1h 52m" },
];

const monthlyData = [
  { month: "Out", recolhas: 3200, eficiencia: 82 },
  { month: "Nov", recolhas: 3450, eficiencia: 84 },
  { month: "Dez", recolhas: 2980, eficiencia: 79 },
  { month: "Jan", recolhas: 3600, eficiencia: 85 },
  { month: "Fev", recolhas: 3380, eficiencia: 86 },
  { month: "Mar", recolhas: 3720, eficiencia: 87 },
];

const zonePerformance = [
  { zone: "Ingombota", volume: 245, eficiencia: 92, satisfaction: 4.5 },
  { zone: "Maianga", volume: 198, eficiencia: 88, satisfaction: 4.2 },
  { zone: "Rangel", volume: 176, eficiencia: 78, satisfaction: 3.8 },
  { zone: "Sambizanga", volume: 152, eficiencia: 75, satisfaction: 3.5 },
  { zone: "Cazenga", volume: 134, eficiencia: 70, satisfaction: 3.2 },
  { zone: "Viana", volume: 98, eficiencia: 65, satisfaction: 3.0 },
];

function effColor(v: number) { return v >= 85 ? "text-success" : v >= 70 ? "text-warning" : "text-destructive"; }
function effBg(v: number) { return v >= 85 ? "bg-success" : v >= 70 ? "bg-warning" : "bg-destructive"; }

export default function PerformancePage() {
  const maxMonthly = Math.max(...monthlyData.map(d => d.recolhas));
  const maxZoneVol = Math.max(...zonePerformance.map(z => z.volume));

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-foreground">Análise de Performance</h1>
        <p className="text-xs text-muted-foreground">Visão consolidada dos resultados operacionais da empresa.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map(k => (
          <Card key={k.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${k.surface} shrink-0`}>
                <k.icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground leading-none">{k.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {k.trend === "up" ? <TrendingUp className="h-3 w-3 text-success" /> : <TrendingDown className="h-3 w-3 text-destructive" />}
                  <span className="text-[10px] text-success font-medium">{k.change}</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">{k.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Monthly Evolution */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-info" />
              Evolução Mensal
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-end gap-2 h-32">
              {monthlyData.map(d => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1 h-full">
                  <span className="text-[9px] font-medium text-foreground">{d.recolhas}</span>
                  <div className="w-full flex-1 flex flex-col justify-end">
                    <div className="w-full bg-info/70 rounded-t transition-all" style={{ height: `${(d.recolhas / maxMonthly) * 100}%` }} />
                  </div>
                  <span className="text-[9px] text-muted-foreground">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-4 text-[10px] text-muted-foreground">
              <span>Média eficiência: {(monthlyData.reduce((a, b) => a + b.eficiencia, 0) / monthlyData.length).toFixed(0)}%</span>
              <span>Total recolhas: {monthlyData.reduce((a, b) => a + b.recolhas, 0).toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Performance por Equipa
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="border border-border rounded-md overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-muted/30 border-b border-border">
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Equipa</th>
                    <th className="text-center px-2 py-2 font-semibold text-muted-foreground">Rec.</th>
                    <th className="text-center px-2 py-2 font-semibold text-muted-foreground">Efic.</th>
                    <th className="text-center px-2 py-2 font-semibold text-muted-foreground">Inc.</th>
                    <th className="text-center px-2 py-2 font-semibold text-muted-foreground">Tempo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {teamPerformance.map(t => (
                    <tr key={t.name} className="hover:bg-muted/20">
                      <td className="px-3 py-2 font-medium text-foreground">{t.name}</td>
                      <td className="text-center px-2 py-2">{t.recolhas}</td>
                      <td className="text-center px-2 py-2">
                        <span className={`font-semibold ${effColor(t.eficiencia)}`}>{t.eficiencia}%</span>
                      </td>
                      <td className="text-center px-2 py-2">
                        <span className={t.incidentes > 0 ? "text-destructive font-medium" : "text-success"}>{t.incidentes}</span>
                      </td>
                      <td className="text-center px-2 py-2 text-muted-foreground">{t.tempo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Performance */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Target className="h-4 w-4 text-warning" />
            Performance por Zona
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {zonePerformance.map(z => (
              <div key={z.zone} className="flex items-center gap-4">
                <span className="text-xs text-foreground w-24 shrink-0 font-medium">{z.zone}</span>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full rounded-full ${effBg(z.eficiencia)}`} style={{ width: `${(z.volume / maxZoneVol) * 100}%` }} />
                </div>
                <span className="text-[11px] text-foreground w-14 text-right">{z.volume} ton</span>
                <span className={`text-[11px] font-medium w-10 text-right ${effColor(z.eficiencia)}`}>{z.eficiencia}%</span>
                <span className="text-[10px] text-warning w-8 text-right">★ {z.satisfaction}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
