import { CalendarClock, Clock, Users, MapPin, CheckCircle2, AlertTriangle, Truck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const turnoActual = {
  id: "T-042",
  periodo: "Manhã",
  inicio: "06:00",
  fim: "14:00",
  equipa: "Equipa Alpha",
  lider: "João Silva",
  zona: "Ingombota / Maianga",
  progresso: 65,
  tarefasConcluidas: 8,
  tarefasTotal: 12,
};

const escalaSemanal = [
  { dia: "Segunda", data: "31/03", turno: "Manhã", equipa: "Alpha", zona: "Ingombota", status: "concluído" },
  { dia: "Terça", data: "01/04", turno: "Manhã", equipa: "Alpha", zona: "Maianga", status: "concluído" },
  { dia: "Quarta", data: "02/04", turno: "Tarde", equipa: "Alpha", zona: "Rangel", status: "concluído" },
  { dia: "Quinta", data: "03/04", turno: "Manhã", equipa: "Alpha", zona: "Sambizanga", status: "concluído" },
  { dia: "Sexta", data: "04/04", turno: "Manhã", equipa: "Alpha", zona: "Ingombota / Maianga", status: "em curso" },
  { dia: "Sábado", data: "05/04", turno: "Manhã", equipa: "Alpha", zona: "Cazenga", status: "agendado" },
  { dia: "Domingo", data: "06/04", turno: "—", equipa: "—", zona: "—", status: "folga" },
];

const membrosEquipa = [
  { nome: "João Silva", cargo: "Líder de Equipa", status: "activo" },
  { nome: "Maria Santos", cargo: "Operador de Campo", status: "activo" },
  { nome: "Carlos Neto", cargo: "Motorista", status: "activo" },
  { nome: "Ana Ferreira", cargo: "Operador de Campo", status: "activo" },
  { nome: "Pedro Costa", cargo: "Operador de Campo", status: "ausente" },
  { nome: "Luísa Mendes", cargo: "Motorista", status: "activo" },
];

const statusConfig: Record<string, { label: string; color: string; badge: "default" | "secondary" | "destructive" | "outline" }> = {
  "concluído": { label: "Concluído", color: "text-success", badge: "default" },
  "em curso": { label: "Em Curso", color: "text-info", badge: "default" },
  agendado: { label: "Agendado", color: "text-muted-foreground", badge: "secondary" },
  folga: { label: "Folga", color: "text-warning", badge: "outline" },
};

export default function TurnosEscalas() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Turnos & Escalas</h1>
        <p className="text-sm text-muted-foreground">Acompanhe o turno actual, escalas semanais e a composição da equipa.</p>
      </div>

      {/* Turno Actual */}
      <Card className="border-border/50 border-l-4 border-l-info">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-info" />
            Turno Actual — {turnoActual.periodo}
            <Badge variant="default" className="ml-auto text-[10px]">Em Curso</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <div>
                <p className="text-[10px] text-muted-foreground">Horário</p>
                <p className="text-xs font-medium text-foreground">{turnoActual.inicio} — {turnoActual.fim}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-muted-foreground" />
              <div>
                <p className="text-[10px] text-muted-foreground">Equipa</p>
                <p className="text-xs font-medium text-foreground">{turnoActual.equipa}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <div>
                <p className="text-[10px] text-muted-foreground">Zona</p>
                <p className="text-xs font-medium text-foreground">{turnoActual.zona}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-muted-foreground" />
              <div>
                <p className="text-[10px] text-muted-foreground">Tarefas</p>
                <p className="text-xs font-medium text-foreground">{turnoActual.tarefasConcluidas}/{turnoActual.tarefasTotal}</p>
              </div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>Progresso do turno</span>
              <span>{turnoActual.progresso}%</span>
            </div>
            <Progress value={turnoActual.progresso} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Escala Semanal */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-success" />
              Escala Semanal
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="border border-border rounded-md overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Dia</th>
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground hidden sm:table-cell">Turno</th>
                    <th className="text-left px-3 py-2 font-semibold text-muted-foreground">Zona</th>
                    <th className="text-center px-3 py-2 font-semibold text-muted-foreground">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {escalaSemanal.map((e) => {
                    const cfg = statusConfig[e.status];
                    const isToday = e.status === "em curso";
                    return (
                      <tr key={e.dia} className={`transition-colors ${isToday ? "bg-info/5" : "hover:bg-muted/20"}`}>
                        <td className="px-3 py-2">
                          <span className={`font-medium ${isToday ? "text-info" : "text-foreground"}`}>{e.dia}</span>
                          <span className="text-[10px] text-muted-foreground ml-1">{e.data}</span>
                        </td>
                        <td className="px-3 py-2 text-muted-foreground hidden sm:table-cell">{e.turno}</td>
                        <td className="px-3 py-2 text-muted-foreground">{e.zona}</td>
                        <td className="text-center px-3 py-2">
                          <Badge variant={cfg.badge} className="text-[9px]">{cfg.label}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Membros da Equipa */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Users className="h-4 w-4 text-info" />
              Membros da Equipa
              <Badge variant="secondary" className="ml-auto text-[10px]">{membrosEquipa.length} membros</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            {membrosEquipa.map((m) => (
              <div key={m.nome} className="flex items-center gap-3 p-2.5 rounded-md border border-border hover:bg-muted/20 transition-colors">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0">
                  {m.nome.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground">{m.nome}</p>
                  <p className="text-[10px] text-muted-foreground">{m.cargo}</p>
                </div>
                <span className={`h-2 w-2 rounded-full shrink-0 ${m.status === "activo" ? "bg-success" : "bg-muted-foreground"}`} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
