import { useState } from "react";
import { Truck, Wrench, PauseCircle, AlertTriangle, Fuel, Plus, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Camiao {
  id: string;
  plate: string;
  status: string;
  route: string;
  team: string;
  load: number;
  fuel: number;
  km: number;
}

const initialTrucks: Camiao[] = [
  { id: "CM-01", plate: "LD-42-AB", status: "operation", route: "Rota 3", team: "Alpha", load: 65, fuel: 72, km: 12450 },
  { id: "CM-02", plate: "LD-18-CD", status: "operation", route: "Rota 1", team: "Delta", load: 80, fuel: 55, km: 23100 },
  { id: "CM-03", plate: "LD-55-EF", status: "stopped", route: "—", team: "—", load: 0, fuel: 90, km: 18700 },
  { id: "CM-04", plate: "LD-33-GH", status: "operation", route: "Rota 7", team: "Bravo", load: 45, fuel: 68, km: 9800 },
  { id: "CM-07", plate: "LD-71-IJ", status: "delayed", route: "Rota 12", team: "Charlie", load: 55, fuel: 40, km: 31200 },
  { id: "CM-09", plate: "LD-29-KL", status: "operation", route: "Rota 5", team: "Echo", load: 30, fuel: 82, km: 7600 },
  { id: "CM-11", plate: "LD-66-MN", status: "maintenance", route: "—", team: "—", load: 0, fuel: 15, km: 42300 },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  operation: { label: "Em Operação", color: "bg-success/10 text-success", icon: Truck },
  delayed: { label: "Atrasado", color: "bg-warning/10 text-warning", icon: AlertTriangle },
  maintenance: { label: "Manutenção", color: "bg-info/10 text-info", icon: Wrench },
  stopped: { label: "Parado", color: "bg-muted text-muted-foreground", icon: PauseCircle },
};

export default function CamioesPage() {
  const [trucks, setTrucks] = useState<Camiao[]>(initialTrucks);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selected, setSelected] = useState<Camiao | null>(null);
  const [form, setForm] = useState({ plate: "", status: "stopped", route: "", team: "", fuel: "100", km: "0" });
  const { toast } = useToast();

  const handleCreate = () => {
    if (!form.plate) { toast({ title: "Insira a matrícula", variant: "destructive" }); return; }
    const nextNum = trucks.length + 1;
    const novo: Camiao = {
      id: `CM-${String(nextNum).padStart(2, "0")}`,
      plate: form.plate,
      status: form.status,
      route: form.route || "—",
      team: form.team || "—",
      load: 0,
      fuel: parseInt(form.fuel) || 100,
      km: parseInt(form.km) || 0,
    };
    setTrucks(prev => [...prev, novo]);
    setShowCreate(false);
    setForm({ plate: "", status: "stopped", route: "", team: "", fuel: "100", km: "0" });
    toast({ title: "Camião registado com sucesso" });
  };

  const handleEdit = () => {
    if (!selected) return;
    setTrucks(prev => prev.map(t => t.id === selected.id ? {
      ...selected,
      plate: form.plate || selected.plate,
      status: form.status || selected.status,
      route: form.route || selected.route,
      team: form.team || selected.team,
      fuel: parseInt(form.fuel) || selected.fuel,
      km: parseInt(form.km) || selected.km,
    } : t));
    setShowEdit(false);
    toast({ title: "Camião atualizado" });
  };

  const handleDelete = (id: string) => {
    setTrucks(prev => prev.filter(t => t.id !== id));
    toast({ title: "Camião removido" });
  };

  const openEdit = (t: Camiao) => {
    setSelected(t);
    setForm({ plate: t.plate, status: t.status, route: t.route, team: t.team, fuel: String(t.fuel), km: String(t.km) });
    setShowEdit(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Gestão de Camiões</h1>
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Registar Camião</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registar Novo Camião</DialogTitle>
              <DialogDescription>Insira os dados do veículo.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2"><Label>Matrícula</Label><Input placeholder="LD-00-XX" value={form.plate} onChange={e => setForm(p => ({ ...p, plate: e.target.value }))} /></div>
              <div className="grid gap-2">
                <Label>Estado</Label>
                <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusConfig).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2"><Label>Combustível (%)</Label><Input type="number" value={form.fuel} onChange={e => setForm(p => ({ ...p, fuel: e.target.value }))} /></div>
                <div className="grid gap-2"><Label>Quilometragem</Label><Input type="number" value={form.km} onChange={e => setForm(p => ({ ...p, km: e.target.value }))} /></div>
              </div>
              <Button onClick={handleCreate} className="mt-2">Registar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(statusConfig).map(([key, cfg]) => {
          const count = trucks.filter(t => t.status === key).length;
          const Icon = cfg.icon;
          return (
            <div key={key} className="border border-border rounded-md bg-card p-3 flex items-center gap-3">
              <div className={`p-1.5 rounded ${cfg.color}`}><Icon className="h-4 w-4" /></div>
              <div>
                <div className="text-lg font-semibold text-foreground leading-none">{count}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{cfg.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {trucks.map(t => {
          const cfg = statusConfig[t.status];
          const Icon = cfg.icon;
          return (
            <div key={t.id} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded ${cfg.color}`}><Icon className="h-4 w-4" /></div>
                  <div>
                    <span className="text-sm font-semibold text-foreground">{t.id}</span>
                    <span className="text-[11px] text-muted-foreground ml-2">{t.plate}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => { setSelected(t); setShowDetail(true); }}><Eye className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => openEdit(t)}><Edit className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive" onClick={() => handleDelete(t.id)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between"><span>Rota</span><span className="text-foreground">{t.route}</span></div>
                <div className="flex justify-between"><span>Equipa</span><span className="text-foreground">{t.team}</span></div>
                <div className="flex justify-between items-center">
                  <span>Carga</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full bg-success" style={{ width: `${t.load}%` }} /></div>
                    <span className="text-foreground w-7 text-right">{t.load}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Combustível</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden"><div className={`h-full rounded-full ${t.fuel > 30 ? 'bg-info' : 'bg-destructive'}`} style={{ width: `${t.fuel}%` }} /></div>
                    <span className="text-foreground w-7 text-right">{t.fuel}%</span>
                  </div>
                </div>
                <div className="flex justify-between"><span>Quilometragem</span><span className="text-foreground">{t.km.toLocaleString()} km</span></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent>
          <DialogHeader><DialogTitle>Detalhes — {selected?.id}</DialogTitle><DialogDescription>Informações do veículo.</DialogDescription></DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              {[
                { l: "Matrícula", v: selected.plate },
                { l: "Estado", v: statusConfig[selected.status]?.label },
                { l: "Rota", v: selected.route },
                { l: "Equipa", v: selected.team },
                { l: "Carga", v: `${selected.load}%` },
                { l: "Combustível", v: `${selected.fuel}%` },
                { l: "Quilometragem", v: `${selected.km.toLocaleString()} km` },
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

      {/* Edit */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent>
          <DialogHeader><DialogTitle>Editar — {selected?.id}</DialogTitle><DialogDescription>Atualize os dados do camião.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2"><Label>Matrícula</Label><Input value={form.plate} onChange={e => setForm(p => ({ ...p, plate: e.target.value }))} /></div>
            <div className="grid gap-2">
              <Label>Estado</Label>
              <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{Object.entries(statusConfig).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2"><Label>Combustível (%)</Label><Input type="number" value={form.fuel} onChange={e => setForm(p => ({ ...p, fuel: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Quilometragem</Label><Input type="number" value={form.km} onChange={e => setForm(p => ({ ...p, km: e.target.value }))} /></div>
            </div>
            <Button onClick={handleEdit} className="mt-2">Guardar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
