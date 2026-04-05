import { useState } from "react";
import { Users, TrendingUp, TrendingDown, Minus, Plus, Edit, Trash2, Eye, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Team {
  name: string;
  members: number;
  routes: number;
  avgTime: string;
  efficiency: number;
  delays: number;
  trend: string;
  leader: string;
}

const initialTeams: Team[] = [
  { name: "Equipa Alpha", members: 6, routes: 6, avgTime: "1h 12m", efficiency: 94, delays: 0, trend: "up", leader: "João Silva" },
  { name: "Equipa Bravo", members: 5, routes: 5, avgTime: "1h 28m", efficiency: 87, delays: 1, trend: "stable", leader: "Maria Santos" },
  { name: "Equipa Charlie", members: 5, routes: 4, avgTime: "1h 45m", efficiency: 72, delays: 3, trend: "down", leader: "Pedro Costa" },
  { name: "Equipa Delta", members: 6, routes: 5, avgTime: "1h 18m", efficiency: 91, delays: 0, trend: "up", leader: "Ana Mendes" },
  { name: "Equipa Echo", members: 4, routes: 3, avgTime: "1h 52m", efficiency: 68, delays: 2, trend: "down", leader: "Carlos Neto" },
];

const trendIcons: Record<string, React.ReactNode> = {
  up: <TrendingUp className="h-4 w-4 text-success" />,
  down: <TrendingDown className="h-4 w-4 text-destructive" />,
  stable: <Minus className="h-4 w-4 text-muted-foreground" />,
};

function effColor(v: number) { return v >= 90 ? "text-success" : v >= 75 ? "text-warning" : "text-destructive"; }
function effBg(v: number) { return v >= 90 ? "bg-success" : v >= 75 ? "bg-warning" : "bg-destructive"; }

export default function EquipasPage() {
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selected, setSelected] = useState<Team | null>(null);
  const [form, setForm] = useState({ name: "", leader: "", members: "4" });
  const { toast } = useToast();

  const handleCreate = () => {
    if (!form.name || !form.leader) { toast({ title: "Preencha todos os campos", variant: "destructive" }); return; }
    const nova: Team = {
      name: form.name,
      leader: form.leader,
      members: parseInt(form.members) || 4,
      routes: 0,
      avgTime: "—",
      efficiency: 0,
      delays: 0,
      trend: "stable",
    };
    setTeams(prev => [...prev, nova]);
    setShowCreate(false);
    setForm({ name: "", leader: "", members: "4" });
    toast({ title: "Equipa criada com sucesso" });
  };

  const handleEdit = () => {
    if (!selected) return;
    setTeams(prev => prev.map(t => t.name === selected.name ? { ...t, name: form.name || t.name, leader: form.leader || t.leader, members: parseInt(form.members) || t.members } : t));
    setShowEdit(false);
    toast({ title: "Equipa atualizada" });
  };

  const handleDelete = (name: string) => {
    setTeams(prev => prev.filter(t => t.name !== name));
    toast({ title: "Equipa removida" });
  };

  const openEdit = (t: Team) => {
    setSelected(t);
    setForm({ name: t.name, leader: t.leader, members: String(t.members) });
    setShowEdit(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Gestão de Equipas</h1>
        <Dialog open={showCreate} onOpenChange={setShowCreate}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Nova Equipa</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Equipa</DialogTitle>
              <DialogDescription>Defina o nome, líder e número de membros.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2"><Label>Nome da Equipa</Label><Input placeholder="Equipa Foxtrot" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Líder</Label><Input placeholder="Nome do líder" value={form.leader} onChange={e => setForm(p => ({ ...p, leader: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Nº de Membros</Label><Input type="number" value={form.members} onChange={e => setForm(p => ({ ...p, members: e.target.value }))} /></div>
              <Button onClick={handleCreate} className="mt-2">Criar Equipa</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {teams.map(t => (
          <div key={t.name} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-primary/10"><Users className="h-4 w-4 text-primary" /></div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">Líder: {t.leader}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {trendIcons[t.trend]}
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => { setSelected(t); setShowDetail(true); }}><Eye className="h-3 w-3" /></Button>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => openEdit(t)}><Edit className="h-3 w-3" /></Button>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive" onClick={() => handleDelete(t.name)}><Trash2 className="h-3 w-3" /></Button>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-muted-foreground"><span>Membros</span><span className="text-foreground font-medium">{t.members}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Rotas Hoje</span><span className="text-foreground font-medium">{t.routes}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Tempo Médio</span><span className="text-foreground font-medium">{t.avgTime}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Atrasos</span><span className={t.delays > 0 ? "text-destructive font-medium" : "text-success font-medium"}>{t.delays}</span></div>
              <div className="flex justify-between items-center text-muted-foreground">
                <span>Eficiência</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden"><div className={`h-full rounded-full ${effBg(t.efficiency)}`} style={{ width: `${t.efficiency}%` }} /></div>
                  <span className={`font-semibold ${effColor(t.efficiency)}`}>{t.efficiency}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent>
          <DialogHeader><DialogTitle>{selected?.name}</DialogTitle><DialogDescription>Detalhes da equipa.</DialogDescription></DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              {[
                { l: "Líder", v: selected.leader },
                { l: "Membros", v: String(selected.members) },
                { l: "Rotas Hoje", v: String(selected.routes) },
                { l: "Tempo Médio", v: selected.avgTime },
                { l: "Atrasos", v: String(selected.delays) },
                { l: "Eficiência", v: `${selected.efficiency}%` },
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

      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent>
          <DialogHeader><DialogTitle>Editar — {selected?.name}</DialogTitle><DialogDescription>Atualize os dados da equipa.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2"><Label>Nome</Label><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
            <div className="grid gap-2"><Label>Líder</Label><Input value={form.leader} onChange={e => setForm(p => ({ ...p, leader: e.target.value }))} /></div>
            <div className="grid gap-2"><Label>Membros</Label><Input type="number" value={form.members} onChange={e => setForm(p => ({ ...p, members: e.target.value }))} /></div>
            <Button onClick={handleEdit} className="mt-2">Guardar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
