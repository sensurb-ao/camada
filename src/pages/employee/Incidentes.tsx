import { useState } from "react";
import { AlertTriangle, Ban, Trash2, Wrench, Clock, CheckCircle2, Plus, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Incidente {
  id: string;
  tipo: string;
  icon: React.ElementType;
  local: string;
  descricao: string;
  prioridade: "alta" | "média" | "baixa";
  hora: string;
  data: string;
  status: "reportado" | "em análise" | "resolvido";
}

const initialIncidentes: Incidente[] = [
  { id: "INC-012", tipo: "Contentor danificado", icon: Trash2, local: "Rua da Missão, Ingombota", descricao: "Tampa partida, lixo exposto", prioridade: "alta", hora: "08:45", data: "04/04/2026", status: "reportado" },
  { id: "INC-011", tipo: "Acesso bloqueado", icon: Ban, local: "Largo do Kinaxixi", descricao: "Veículo estacionado bloqueia acesso ao contentor", prioridade: "média", hora: "09:12", data: "04/04/2026", status: "em análise" },
  { id: "INC-010", tipo: "Sensor inoperante", icon: Wrench, local: "Av. Hoji ya Henda, Maianga", descricao: "Sensor S-006 sem resposta há 3 horas", prioridade: "alta", hora: "10:30", data: "04/04/2026", status: "reportado" },
  { id: "INC-009", tipo: "Derrame de resíduos", icon: AlertTriangle, local: "Rua Amílcar Cabral, Rangel", descricao: "Lixo espalhado junto ao contentor S-005", prioridade: "alta", hora: "07:20", data: "03/04/2026", status: "resolvido" },
  { id: "INC-008", tipo: "Contentor cheio", icon: Trash2, local: "Bairro Popular, Cazenga", descricao: "Contentor S-009 a transbordar", prioridade: "média", hora: "11:00", data: "03/04/2026", status: "resolvido" },
];

const priorityConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  alta: { label: "Alta", variant: "destructive" },
  "média": { label: "Média", variant: "default" },
  baixa: { label: "Baixa", variant: "secondary" },
};

const statusConfig: Record<string, { label: string; color: string }> = {
  reportado: { label: "Reportado", color: "text-warning" },
  "em análise": { label: "Em Análise", color: "text-info" },
  resolvido: { label: "Resolvido", color: "text-success" },
};

const tiposIncidente = [
  "Contentor danificado",
  "Contentor cheio",
  "Acesso bloqueado",
  "Sensor inoperante",
  "Derrame de resíduos",
  "Avaria de veículo",
  "Outro",
];

export default function EmployeeIncidentes() {
  const [incidentes, setIncidentes] = useState<Incidente[]>(initialIncidentes);
  const [showCreate, setShowCreate] = useState(false);
  const [newInc, setNewInc] = useState({ tipo: "", local: "", descricao: "", prioridade: "média" });
  const { toast } = useToast();

  const handleCreate = () => {
    if (!newInc.tipo || !newInc.local || !newInc.descricao) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    const novo: Incidente = {
      id: `INC-${String(incidentes.length + 8).padStart(3, "0")}`,
      tipo: newInc.tipo,
      icon: AlertTriangle,
      local: newInc.local,
      descricao: newInc.descricao,
      prioridade: newInc.prioridade as Incidente["prioridade"],
      hora: new Date().toLocaleTimeString("pt-AO", { hour: "2-digit", minute: "2-digit" }),
      data: new Date().toLocaleDateString("pt-AO"),
      status: "reportado",
    };
    setIncidentes((prev) => [novo, ...prev]);
    setShowCreate(false);
    setNewInc({ tipo: "", local: "", descricao: "", prioridade: "média" });
    toast({ title: "Incidente reportado com sucesso" });
  };

  const reportados = incidentes.filter((i) => i.status === "reportado").length;
  const emAnalise = incidentes.filter((i) => i.status === "em análise").length;
  const resolvidos = incidentes.filter((i) => i.status === "resolvido").length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Registo de Incidentes</h1>
          <p className="text-sm text-muted-foreground">Reporte e acompanhe ocorrências no terreno.</p>
        </div>
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Reportar Incidente
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reportar Novo Incidente</DialogTitle>
              <DialogDescription>Descreva a ocorrência com o máximo de detalhe possível.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label>Tipo de Incidente</Label>
                <Select value={newInc.tipo} onValueChange={(v) => setNewInc((p) => ({ ...p, tipo: v }))}>
                  <SelectTrigger><SelectValue placeholder="Selecionar tipo" /></SelectTrigger>
                  <SelectContent>
                    {tiposIncidente.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Localização</Label>
                <Input placeholder="Ex: Rua da Missão, Ingombota" value={newInc.local} onChange={(e) => setNewInc((p) => ({ ...p, local: e.target.value }))} />
              </div>
              <div className="grid gap-2">
                <Label>Prioridade</Label>
                <Select value={newInc.prioridade} onValueChange={(v) => setNewInc((p) => ({ ...p, prioridade: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alta">Alta</SelectItem>
                    <SelectItem value="média">Média</SelectItem>
                    <SelectItem value="baixa">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Descrição</Label>
                <Textarea placeholder="Descreva o incidente..." value={newInc.descricao} onChange={(e) => setNewInc((p) => ({ ...p, descricao: e.target.value }))} rows={3} />
              </div>
              <Button onClick={handleCreate} className="mt-2 gap-1.5">
                <Send className="h-3.5 w-3.5" />
                Submeter Reporte
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Reportados", value: reportados, color: "text-warning" },
          { label: "Em Análise", value: emAnalise, color: "text-info" },
          { label: "Resolvidos", value: resolvidos, color: "text-success" },
        ].map((s) => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-bold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="border border-border rounded-md bg-card divide-y divide-border">
        {incidentes.map((inc) => {
          const Icon = inc.icon;
          const pCfg = priorityConfig[inc.prioridade];
          const sCfg = statusConfig[inc.status];
          return (
            <div key={inc.id} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
              <div className="p-1.5 rounded bg-destructive/10 mt-0.5 shrink-0">
                <Icon className="h-4 w-4 text-destructive" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-foreground">{inc.id}</span>
                  <span className="text-xs font-medium text-foreground">{inc.tipo}</span>
                  <Badge variant={pCfg.variant} className="text-[9px] h-4 px-1.5">{pCfg.label}</Badge>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground mt-0.5">
                  <MapPin className="h-3 w-3" />{inc.local}
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{inc.descricao}</p>
              </div>
              <div className="text-right shrink-0 space-y-1">
                <span className={`text-[10px] font-medium ${sCfg.color}`}>{sCfg.label}</span>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground justify-end">
                  <Clock className="h-3 w-3" />{inc.data} {inc.hora}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
