import { useState } from "react";
import { Route, Clock, CheckCircle2, AlertTriangle, MapPin, Plus, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Rota {
  id: string;
  zona: string;
  equipa: string;
  status: string;
  inicio: string;
  fim: string;
  pontos: number;
}

const initialRotas: Rota[] = [
  { id: "Rota 1", zona: "Ingombota", equipa: "Delta", status: "concluída", inicio: "06:00", fim: "07:45", pontos: 24 },
  { id: "Rota 3", zona: "Maianga", equipa: "Alpha", status: "em andamento", inicio: "06:30", fim: "-", pontos: 18 },
  { id: "Rota 5", zona: "Sambizanga", equipa: "Echo", status: "em andamento", inicio: "07:00", fim: "-", pontos: 22 },
  { id: "Rota 7", zona: "Rangel", equipa: "Bravo", status: "em andamento", inicio: "06:15", fim: "-", pontos: 20 },
  { id: "Rota 9", zona: "Cazenga", equipa: "Echo", status: "atrasada", inicio: "07:30", fim: "-", pontos: 16 },
  { id: "Rota 12", zona: "Viana", equipa: "Charlie", status: "atrasada", inicio: "08:00", fim: "-", pontos: 14 },
  { id: "Rota 2", zona: "Ingombota", equipa: "Alpha", status: "pendente", inicio: "14:00", fim: "-", pontos: 20 },
  { id: "Rota 8", zona: "Maianga", equipa: "Bravo", status: "pendente", inicio: "14:30", fim: "-", pontos: 18 },
];

const statusStyle: Record<string, { color: string; icon: React.ElementType }> = {
  "concluída": { color: "bg-success/10 text-success", icon: CheckCircle2 },
  "em andamento": { color: "bg-info/10 text-info", icon: Route },
  "atrasada": { color: "bg-destructive/10 text-destructive", icon: AlertTriangle },
  "pendente": { color: "bg-muted text-muted-foreground", icon: Clock },
};

const zonas = ["Ingombota", "Maianga", "Sambizanga", "Rangel", "Cazenga", "Viana"];
const equipas = ["Alpha", "Bravo", "Charlie", "Delta", "Echo"];

export default function RotasPage() {
  const [rotas, setRotas] = useState<Rota[]>(initialRotas);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selected, setSelected] = useState<Rota | null>(null);
  const [form, setForm] = useState({ zona: "", equipa: "", inicio: "", pontos: "" });
  const { toast } = useToast();

  const handleCreate = () => {
    if (!form.zona || !form.equipa || !form.inicio) {
      toast({ title: "Preencha todos os campos obrigatórios", variant: "destructive" });
      return;
    }
    const nextNum = rotas.length + 1;
    const nova: Rota = {
      id: `Rota ${nextNum}`,
      zona: form.zona,
      equipa: form.equipa,
      status: "pendente",
      inicio: form.inicio,
      fim: "-",
      pontos: parseInt(form.pontos) || 10,
    };
    setRotas(prev => [...prev, nova]);
    setShowCreate(false);
    setForm({ zona: "", equipa: "", inicio: "", pontos: "" });
    toast({ title: "Rota criada com sucesso" });
  };

  const handleEdit = () => {
    if (!selected) return;
    setRotas(prev => prev.map(r => r.id === selected.id ? { ...selected, zona: form.zona || selected.zona, equipa: form.equipa || selected.equipa, inicio: form.inicio || selected.inicio, pontos: parseInt(form.pontos) || selected.pontos } : r));
    setShowEdit(false);
    toast({ title: "Rota atualizada com sucesso" });
  };

  const handleDelete = (id: string) => {
    setRotas(prev => prev.filter(r => r.id !== id));
    toast({ title: "Rota removida" });
  };

  const openEdit = (r: Rota) => {
    setSelected(r);
    setForm({ zona: r.zona, equipa: r.equipa, inicio: r.inicio, pontos: String(r.pontos) });
    setShowEdit(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Gestão de Rotas</h1>
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Nova Rota</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Rota</DialogTitle>
              <DialogDescription>Defina os detalhes da nova rota de recolha.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label>Zona</Label>
                <Select value={form.zona} onValueChange={v => setForm(p => ({ ...p, zona: v }))}>
                  <SelectTrigger><SelectValue placeholder="Selecionar zona" /></SelectTrigger>
                  <SelectContent>{zonas.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Equipa</Label>
                <Select value={form.equipa} onValueChange={v => setForm(p => ({ ...p, equipa: v }))}>
                  <SelectTrigger><SelectValue placeholder="Selecionar equipa" /></SelectTrigger>
                  <SelectContent>{equipas.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label>Hora de Início</Label>
                  <Input type="time" value={form.inicio} onChange={e => setForm(p => ({ ...p, inicio: e.target.value }))} />
                </div>
                <div className="grid gap-2">
                  <Label>Pontos de Recolha</Label>
                  <Input type="number" placeholder="10" value={form.pontos} onChange={e => setForm(p => ({ ...p, pontos: e.target.value }))} />
                </div>
              </div>
              <Button onClick={handleCreate} className="mt-2">Criar Rota</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Hoje", value: rotas.length, color: "text-foreground" },
          { label: "Concluídas", value: rotas.filter(r => r.status === "concluída").length, color: "text-success" },
          { label: "Em Andamento", value: rotas.filter(r => r.status === "em andamento").length, color: "text-info" },
          { label: "Atrasadas", value: rotas.filter(r => r.status === "atrasada").length, color: "text-destructive" },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-semibold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="border border-border rounded-md bg-card overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left font-medium px-4 py-2.5">Rota</th>
              <th className="text-left font-medium px-3 py-2.5">Zona</th>
              <th className="text-left font-medium px-3 py-2.5">Equipa</th>
              <th className="text-center font-medium px-3 py-2.5">Pontos</th>
              <th className="text-center font-medium px-3 py-2.5">Início</th>
              <th className="text-center font-medium px-3 py-2.5">Fim</th>
              <th className="text-center font-medium px-3 py-2.5">Estado</th>
              <th className="text-right font-medium px-4 py-2.5">Ações</th>
            </tr>
          </thead>
          <tbody>
            {rotas.map(r => {
              const cfg = statusStyle[r.status] || statusStyle["pendente"];
              const Icon = cfg.icon;
              return (
                <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2.5 font-medium text-foreground">{r.id}</td>
                  <td className="px-3 py-2.5 text-foreground">{r.zona}</td>
                  <td className="px-3 py-2.5 text-foreground">{r.equipa}</td>
                  <td className="text-center px-3 py-2.5">{r.pontos}</td>
                  <td className="text-center px-3 py-2.5">{r.inicio}</td>
                  <td className="text-center px-3 py-2.5">{r.fim}</td>
                  <td className="text-center px-3 py-2.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
                      <Icon className="h-3 w-3" />{r.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => { setSelected(r); setShowDetail(true); }}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => openEdit(r)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive" onClick={() => handleDelete(r.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes - {selected?.id}</DialogTitle>
            <DialogDescription>Informações completas da rota.</DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              {[
                { l: "Zona", v: selected.zona },
                { l: "Equipa", v: selected.equipa },
                { l: "Estado", v: selected.status },
                { l: "Início", v: selected.inicio },
                { l: "Fim", v: selected.fim },
                { l: "Pontos de Recolha", v: String(selected.pontos) },
              ].map(i => (
                <div key={i.l} className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">{i.l}</span>
                  <span className="text-foreground font-medium">{i.v}</span>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar - {selected?.id}</DialogTitle>
            <DialogDescription>Atualize os dados da rota.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label>Zona</Label>
              <Select value={form.zona} onValueChange={v => setForm(p => ({ ...p, zona: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{zonas.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Equipa</Label>
              <Select value={form.equipa} onValueChange={v => setForm(p => ({ ...p, equipa: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{equipas.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label>Hora de Início</Label>
                <Input type="time" value={form.inicio} onChange={e => setForm(p => ({ ...p, inicio: e.target.value }))} />
              </div>
              <div className="grid gap-2">
                <Label>Pontos</Label>
                <Input type="number" value={form.pontos} onChange={e => setForm(p => ({ ...p, pontos: e.target.value }))} />
              </div>
            </div>
            <Button onClick={handleEdit} className="mt-2">Guardar Alterações</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
