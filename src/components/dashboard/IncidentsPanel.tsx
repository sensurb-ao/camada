import { AlertTriangle, Ban, Trash2, Wrench, Clock } from "lucide-react";

const incidents = [
  {
    type: "Recolha não realizada",
    icon: Ban,
    location: "Rua da Missão, Ingombota",
    team: "Equipa Charlie",
    priority: "alta",
    time: "08:45",
  },
  {
    type: "Contentor cheio",
    icon: Trash2,
    location: "Av. Hoji ya Henda, Maianga",
    team: "Equipa Bravo",
    priority: "média",
    time: "09:12",
  },
  {
    type: "Avaria do camião",
    icon: Wrench,
    location: "CM-11, Rota 9",
    team: "Equipa Echo",
    priority: "alta",
    time: "10:30",
  },
  {
    type: "Acesso bloqueado",
    icon: AlertTriangle,
    location: "Largo do Kinaxixi",
    team: "Equipa Alpha",
    priority: "baixa",
    time: "11:05",
  },
];

const priorityStyle: Record<string, string> = {
  alta: "bg-destructive/10 text-destructive",
  média: "bg-warning/10 text-warning",
  baixa: "bg-muted text-muted-foreground",
};

export function IncidentsPanel() {
  return (
    <div className="border border-border rounded-md bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Incidentes</h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-destructive/10 text-destructive font-medium">
          {incidents.length} activos
        </span>
      </div>
      <div className="divide-y divide-border">
        {incidents.map((inc, i) => (
          <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
            <div className="p-1.5 rounded bg-destructive/10 mt-0.5">
              <inc.icon className="h-3.5 w-3.5 text-destructive" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-foreground">{inc.type}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{inc.location}</div>
              <div className="text-[11px] text-muted-foreground">{inc.team}</div>
            </div>
            <div className="text-right shrink-0">
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${priorityStyle[inc.priority]}`}>
                {inc.priority}
              </span>
              <div className="flex items-center gap-1 mt-1.5 text-[10px] text-muted-foreground justify-end">
                <Clock className="h-3 w-3" />
                {inc.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
