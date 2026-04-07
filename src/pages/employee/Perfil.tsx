import { User, Clock, CheckCircle2, AlertTriangle, Route, TrendingUp, Calendar, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";

const metricas = {
  horasTrabalhadas: 162,
  horasMeta: 176,
  recolhasRealizadas: 347,
  incidentesReportados: 12,
  turnosCumpridos: 21,
  turnosTotal: 22,
  eficiencia: 94,
  pontualidade: 97,
  avaliacaoMedia: 4.7,
};

const historico = [
  { mes: "Janeiro", horas: 168, recolhas: 320, eficiencia: 91 },
  { mes: "Fevereiro", horas: 160, recolhas: 298, eficiencia: 89 },
  { mes: "Março", horas: 176, recolhas: 365, eficiencia: 95 },
  { mes: "Abril", horas: 162, recolhas: 347, eficiencia: 94 },
];

const conquistas = [
  { titulo: "Turno Perfeito", descricao: "100% tarefas concluídas num turno", data: "02/04/2026", icon: Award },
  { titulo: "Sem Atrasos", descricao: "30 dias consecutivos sem atrasos", data: "28/03/2026", icon: Clock },
  { titulo: "Reporte Rápido", descricao: "Incidente reportado em menos de 5 min", data: "15/03/2026", icon: AlertTriangle },
];

export default function PerfilPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Meu Perfil & Métricas</h1>
        <p className="text-sm text-muted-foreground">Acompanhe o seu desempenho e histórico profissional.</p>
      </div>

      {/* Profile Card */}
      <Card className="border-border/50">
        <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold shrink-0">
            {user?.name.split(" ").map((n) => n[0]).join("").slice(0, 2) || "FO"}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">{user?.name || "Funcionário Operacional"}</h2>
            <p className="text-xs text-muted-foreground">{user?.email || "func@sensurb.ao"}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant="default" className="text-[10px]">Operador de Campo</Badge>
              <Badge variant="secondary" className="text-[10px]">Equipa Alpha</Badge>
              <Badge variant="outline" className="text-[10px]">Desde Nov 2024</Badge>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-2xl font-bold text-foreground">{metricas.avaliacaoMedia}</div>
            <div className="text-[10px] text-muted-foreground">Avaliação Média</div>
            <div className="flex gap-0.5 mt-1 justify-end">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className={`h-2 w-2 rounded-full ${s <= Math.round(metricas.avaliacaoMedia) ? "bg-warning" : "bg-muted"}`} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          { label: "Horas Trabalhadas", value: `${metricas.horasTrabalhadas}h`, sub: `de ${metricas.horasMeta}h`, icon: Clock, color: "text-info", bg: "bg-info/10" },
          { label: "Recolhas Realizadas", value: String(metricas.recolhasRealizadas), sub: "este mês", icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
          { label: "Eficiência", value: `${metricas.eficiencia}%`, sub: "média mensal", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10" },
          { label: "Pontualidade", value: `${metricas.pontualidade}%`, sub: `${metricas.turnosCumpridos}/${metricas.turnosTotal} turnos`, icon: Calendar, color: "text-warning", bg: "bg-warning/10" },
        ].map((k) => (
          <Card key={k.label} className="border-border/50">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${k.bg}`}>
                <k.icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground leading-none">{k.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{k.label}</p>
                <p className="text-[10px] text-muted-foreground">{k.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Monthly History */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Evolução Mensal
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="border border-border rounded-md overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Mês</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Horas</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Recolhas</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Eficiência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {historico.map((h) => (
                    <tr key={h.mes} className="hover:bg-muted/20 transition-colors">
                      <td className="px-3 py-2 font-medium text-foreground">{h.mes}</td>
                      <td className="text-center px-3 py-2 text-muted-foreground">{h.horas}h</td>
                      <td className="text-center px-3 py-2 text-muted-foreground">{h.recolhas}</td>
                      <td className="text-center px-3 py-2">
                        <span className={`font-semibold ${h.eficiencia >= 90 ? "text-success" : h.eficiencia >= 75 ? "text-warning" : "text-destructive"}`}>
                          {h.eficiencia}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Award className="h-4 w-4 text-warning" />
              Conquistas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {conquistas.map((c) => (
              <div key={c.titulo} className="flex items-start gap-3 p-3 rounded-md border border-border hover:bg-muted/20 transition-colors">
                <div className="p-2 rounded-md bg-warning/10 shrink-0">
                  <c.icon className="h-4 w-4 text-warning" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{c.titulo}</p>
                  <p className="text-[11px] text-muted-foreground">{c.descricao}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{c.data}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}