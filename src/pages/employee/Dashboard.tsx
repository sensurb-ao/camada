import { Activity, AlertTriangle, MapPinned, TimerReset, Truck, CheckCircle, Clock, Route } from "lucide-react";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { ContainerMap } from "@/components/dashboard/ContainerMap";
import { SensorStatusPanel } from "@/components/dashboard/SensorStatusPanel";
import { WasteAnalytics } from "@/components/dashboard/WasteAnalytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const monitoringHighlights = [
  { label: "Sensores Activos", value: "11/12", icon: Activity, tone: "text-success", surface: "bg-success/10" },
  { label: "Alertas Críticos", value: "3", icon: AlertTriangle, tone: "text-destructive", surface: "bg-destructive/10" },
  { label: "Rotas Sob Vigia", value: "5", icon: MapPinned, tone: "text-info", surface: "bg-info/10" },
  { label: "Próxima Janela", value: "45 min", icon: TimerReset, tone: "text-warning", surface: "bg-warning/10" },
];

const tarefasTurno = [
  { id: 1, descricao: "Verificar contentores Zona Ingombota", prioridade: "alta", status: "em_curso", hora: "08:00" },
  { id: 2, descricao: "Monitorar rota R-003 (Maianga)", prioridade: "media", status: "pendente", hora: "09:30" },
  { id: 3, descricao: "Confirmar recolha Ecoponto Cazenga", prioridade: "alta", status: "pendente", hora: "10:00" },
  { id: 4, descricao: "Reportar estado sensores Sambizanga", prioridade: "baixa", status: "concluido", hora: "07:30" },
  { id: 5, descricao: "Acompanhar camião CM-004 (manutenção)", prioridade: "media", status: "pendente", hora: "11:00" },
];

const rotasAtribuidas = [
  { id: "R-001", zona: "Ingombota", camiao: "CM-001", progresso: 75, paragens: "12/16", estado: "em_curso" },
  { id: "R-003", zona: "Maianga", camiao: "CM-003", progresso: 30, paragens: "5/18", estado: "em_curso" },
  { id: "R-005", zona: "Rangel", camiao: "CM-007", progresso: 0, paragens: "0/14", estado: "agendada" },
];

const prioridadeConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  alta: { label: "Alta", variant: "destructive" },
  media: { label: "Média", variant: "default" },
  baixa: { label: "Baixa", variant: "secondary" },
};

const statusTarefaConfig: Record<string, { label: string; color: string }> = {
  pendente: { label: "Pendente", color: "text-warning" },
  em_curso: { label: "Em Curso", color: "text-info" },
  concluido: { label: "Concluído", color: "text-success" },
};

export default function EmployeeDashboard() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Monitoramento Operacional</h1>
        <p className="text-sm text-muted-foreground">
          Acompanhamento de sensores, tarefas do turno e fluxo operacional.
        </p>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {monitoringHighlights.map((item) => (
          <Card key={item.label} className="border-border/50">
            <CardContent className="flex items-center gap-3 p-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.surface}`}>
                <item.icon className={`h-4 w-4 ${item.tone}`} />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-bold text-foreground leading-none">{item.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{item.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tarefas do Turno + Rotas Atribuídas */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Tarefas */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-info" />
              Tarefas do Turno
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            {tarefasTurno.map((t) => {
              const pCfg = prioridadeConfig[t.prioridade];
              const sCfg = statusTarefaConfig[t.status];
              return (
                <div key={t.id} className="flex items-center gap-3 p-2.5 rounded-md border border-border hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground shrink-0 w-12">
                    <Clock className="h-3 w-3" />
                    {t.hora}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{t.descricao}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={pCfg.variant} className="text-[9px] h-4 px-1.5">{pCfg.label}</Badge>
                      <span className={`text-[10px] font-medium ${sCfg.color}`}>{sCfg.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Rotas Atribuídas */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Route className="h-4 w-4 text-success" />
              Rotas Atribuídas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {rotasAtribuidas.map((r) => (
              <div key={r.id} className="p-3 rounded-md border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground">{r.id}</span>
                    <span className="text-[10px] text-muted-foreground">· {r.zona}</span>
                  </div>
                  <Badge variant={r.estado === "em_curso" ? "default" : "secondary"} className="text-[9px] h-4 px-1.5">
                    {r.estado === "em_curso" ? "Em Curso" : "Agendada"}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <Truck className="h-3 w-3" />
                  <span>{r.camiao}</span>
                  <span className="ml-auto">{r.paragens} paragens</span>
                </div>
                <Progress value={r.progresso} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Map + Sensors */}
      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-4">
        <div className="2xl:col-span-2">
          <ContainerMap />
        </div>
        <SensorStatusPanel />
      </div>

      {/* Alerts + Analytics */}
      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-4">
        <div className="2xl:col-span-2">
          <AlertsFeed />
        </div>
        <WasteAnalytics />
      </div>
    </div>
  );
}
