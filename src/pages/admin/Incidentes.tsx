import { useState } from "react";
import { AlertTriangle, Ban, Trash2, Wrench, Clock, Plus, MapPin, Send, Eye, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface Incident {
  id: string;
  type: string;
  icon: React.ElementType;
  location: string;
  team: string;
  priority: string;
  time: string;
  status: string;
  description: string;
}

const initialIncidents: Incident[] = [
  { id: "INC-001", type: "Recolha não realizada", icon: Ban, location: "Rua da Missão, Ingombota", team: "Charlie", priority: "alta", time: "08:45", status: "aberto", description: "Contentor não recolhido na rota matinal" },
  { id: "INC-002", type: "Contentor cheio", icon: Trash2, location: "Av. Hoji ya Henda, Maianga", team: "Bravo", priority: "média", time: "09:12", status: "em resolução", description: "Contentor a transbordar" },
  { id: "INC-003", type: "Avaria do camião", icon: Wrench, location: "CM-11, Rota 9", team: "Echo", priority: "alta", time: "10:30", status: "aberto", description: "Motor com falha mecânica" },
  { id: "INC-004", type: "Acesso bloqueado", icon: AlertTriangle, location: "Largo do Kinaxixi", team: "Alpha", priority: "baixa", time: "11:05", status: "resolvido", description: "Veículo estacionado removido" },
  { id: "INC-005", type: "Contentor danificado", icon: Trash2, location: "Rua Amílcar Cabral, Rangel", team: "Bravo", priority: "média", time: "11:30", status: "aberto", description: "Tampa partida" },
  { id: "INC-006", type: "Recolha não realizada", icon: Ban, location: "Bairro Popular, Cazenga", team: "Echo", priority: "alta", time: "12:00", status: "aberto", description: "Zona inacessível" },
];

const priorityStyle: Record<string, string> = {
  alta: "bg-destructive/10 text-destructive",
  "média": "bg-warning/10 text-warning",
  baixa: "bg-muted text-muted-foreground",
};

const statusStyle: Record<string, string> = {
  aberto: "bg-destructive/10 text-destructive",
  "em resolução": "bg-warning/10 text-warning",
  resolvido: "bg-success/10 text-success",
};

const tiposIncidente = ["Recolha não realizada", "Contentor cheio", "Contentor danificado", "Avaria do camião", "Acesso bloqueado", "Derrame de resíduos", "Sensor inoperante"];
const equipas = ["Alpha", "Bravo", "Charlie", "Delta", "Echo"];

export default function IncidentesPage() {
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selected, setSelected] = useState<Incident | null>(null);
  const [form, setForm] = useState({ type: "", location: "", team: "", priority: "média", description: "" });
  const { toast } = useToast();

  const handleCreate = () => {
    if (!form.type || !form.location) { toast({ title: "Preencha os campos obrigatórios", variant: "destructive" }); return; }
    const novo: Incident = {
      id: `INC-${String(incidents.length + 1).padStart(3, "0")}`,
      type: form.type,
      icon: AlertTriangle,
      location: form.location,
      team: form.team || "—",
      priority: form.priority,
      time: new Date().toLocaleTimeString("pt-AO", { hour: "2-digit", minute: "2-digit" }),
      status: "aberto",
      description: form.description,
    };
    setIncidents(prev => [novo, ...prev]);
    setShowCreate(false);
    setForm({ type: "", location: "", team: "", priority: "média", description: "" });
    toast({ title: "Incidente reportado com sucesso" });
  };

  const handleResolve = (id: string) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, status: "resolvido" } : i));
    toast({ title: "Incidente marcado como resolvido" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Incidentes</h1>
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogTrigger asChild>
            <Button size="sm" variant="destructive" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Reportar Incidente</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reportar Incidente</DialogTitle>
              <DialogDescription>Registe uma nova ocorrência operacional.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label>Tipo</Label>
                <Select value={form.type} onValueChange={v => setForm(p => ({ ...p, type: v }))}>
                  <SelectTrigger><SelectValue placeholder="Selecionar tipo" /></SelectTrigger>
                  <SelectContent>{tiposIncidente.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="grid gap-2"><Label>Localização</Label><Input placeholder="Rua ou local" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label>Equipa</Label>
                  <Select value={form.team} onValueChange={v => setForm(p => ({ ...p, team: v }))}>
                    <SelectTrigger><SelectValue placeholder="Equipa" /></SelectTrigger>
                    <SelectContent>{equipas.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Prioridade</Label>
                  <Select value={form.priority} onValueChange={v => setForm(p => ({ ...p, priority: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alta">Alta</SelectItem>
                      <SelectItem value="média">Média</SelectItem>
                      <SelectItem value="baixa">Baixa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2"><Label>Descrição</Label><Textarea placeholder="Detalhe a ocorrência..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} /></div>
              <Button onClick={handleCreate} variant="destructive" className="mt-2 gap-1.5"><Send className="h-3.5 w-3.5" />Submeter</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Abertos", value: incidents.filter(i => i.status === "aberto").length, color: "text-destructive" },
          { label: "Em Resolução", value: incidents.filter(i => i.status === "em resolução").length, color: "text-warning" },
          { label: "Resolvidos", value: incidents.filter(i => i.status === "resolvido").length, color: "text-success" },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-semibold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="border border-border rounded-md bg-card divide-y divide-border">
        {incidents.map(inc => {
          const Icon = inc.icon;
          return (
            <div key={inc.id} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
              <div className="p-1.5 rounded bg-destructive/10 mt-0.5 shrink-0"><Icon className="h-4 w-4 text-destructive" /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">{inc.id}</span>
                  <span className="text-xs font-medium text-foreground">{inc.type}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{inc.location}</div>
                <div className="text-[11px] text-muted-foreground">Equipa {inc.team}</div>
              </div>
              <div className="text-right shrink-0 space-y-1">
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${priorityStyle[inc.priority]}`}>{inc.priority}</span>
                <br />
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${statusStyle[inc.status]}`}>{inc.status}</span>
                <div className="flex items-center gap-1 mt-1 text-[10px] text-muted-foreground justify-end">
                  <Clock className="h-3 w-3" />{inc.time}
                </div>
                <div className="flex gap-1 mt-1 justify-end">
                  <Button variant="ghost" size="sm" className="h-6 px-1.5 text-[10px]" onClick={() => { setSelected(inc); setShowDetail(true); }}>
                    <Eye className="h-3 w-3" />
                  </Button>
                  {inc.status !== "resolvido" && (
                    <Button variant="ghost" size="sm" className="h-6 px-1.5 text-[10px] text-success" onClick={() => handleResolve(inc.id)}>
                      <CheckCircle2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent>
          <DialogHeader><DialogTitle>Incidente {selected?.id}</DialogTitle><DialogDescription>Detalhes da ocorrência.</DialogDescription></DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              {[
                { l: "Tipo", v: selected.type },
                { l: "Local", v: selected.location },
                { l: "Equipa", v: selected.team },
                { l: "Prioridade", v: selected.priority },
                { l: "Estado", v: selected.status },
                { l: "Hora", v: selected.time },
                { l: "Descrição", v: selected.description || "—" },
              ].map(i => (
                <div key={i.l} className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">{i.l}</span>
                  <span className="text-foreground font-medium text-right max-w-[60%]">{i.v}</span>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
