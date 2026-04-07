import { useState } from "react";
import { Users, TrendingUp, TrendingDown, Minus, Plus, Edit, Trash2, Eye, UserPlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Member {
  id: string;
  nome: string;
  cargo: string;
}

interface Team {
  name: string;
  members: Member[];
  routes: number;
  avgTime: string;
  efficiency: number;
  delays: number;
  trend: string;
  leader: string;
}

const colaboradoresDisponiveis: Member[] = [
  { id: "C-001", nome: "João Mendes", cargo: "Motorista" },
  { id: "C-002", nome: "Maria Silva", cargo: "Operador de Campo" },
  { id: "C-003", nome: "Carlos Neto", cargo: "Supervisor" },
  { id: "C-004", nome: "Ana Ferreira", cargo: "Operador de Campo" },
  { id: "C-005", nome: "Pedro Santos", cargo: "Motorista" },
  { id: "C-006", nome: "Luísa Mendes", cargo: "Motorista" },
  { id: "C-007", nome: "Rui Almeida", cargo: "Operador de Campo" },
  { id: "C-008", nome: "Sofia Costa", cargo: "Operador de Campo" },
];

const initialTeams: Team[] = [
  { name: "Equipa Alpha", members: [colaboradoresDisponiveis[0], colaboradoresDisponiveis[1], colaboradoresDisponiveis[2]], routes: 6, avgTime: "1h 12m", efficiency: 94, delays: 0, trend: "up", leader: "João Silva" },
  { name: "Equipa Bravo", members: [colaboradoresDisponiveis[3], colaboradoresDisponiveis[4]], routes: 5, avgTime: "1h 28m", efficiency: 87, delays: 1, trend: "stable", leader: "Maria Santos" },
  { name: "Equipa Charlie", members: [colaboradoresDisponiveis[5], colaboradoresDisponiveis[6]], routes: 4, avgTime: "1h 45m", efficiency: 72, delays: 3, trend: "down", leader: "Pedro Costa" },
  { name: "Equipa Delta", members: [colaboradoresDisponiveis[7]], routes: 5, avgTime: "1h 18m", efficiency: 91, delays: 0, trend: "up", leader: "Ana Mendes" },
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
  const [showAddMember, setShowAddMember] = useState(false);
  const [selected, setSelected] = useState<Team | null>(null);
  const [form, setForm] = useState({ name: "", leader: "" });
  const [selectedMember, setSelectedMember] = useState("");
  const { toast } = useToast();

  const handleCreate = () => {
    if (!form.name || !form.leader) { toast({ title: "Preencha todos os campos", variant: "destructive" }); return; }
    const nova: Team = {
      name: form.name,
      leader: form.leader,
      members: [],
      routes: 0,
      avgTime: "—",
      efficiency: 0,
      delays: 0,
      trend: "stable",
    };
    setTeams(prev => [...prev, nova]);
    setShowCreate(false);
    setForm({ name: "", leader: "" });
    toast({ title: "Equipa criada com sucesso" });
  };

  const handleEdit = () => {
    if (!selected) return;
    setTeams(prev => prev.map(t => t.name === selected.name ? { ...t, name: form.name || t.name, leader: form.leader || t.leader } : t));
    setShowEdit(false);
    toast({ title: "Equipa atualizada" });
  };

  const handleDelete = (name: string) => {
    setTeams(prev => prev.filter(t => t.name !== name));
    toast({ title: "Equipa removida" });
  };

  const openEdit = (t: Team) => {
    setSelected(t);
    setForm({ name: t.name, leader: t.leader });
    setShowEdit(true);
  };

  const getAvailableMembers = (team: Team) => {
    const assignedIds = new Set(teams.flatMap(t => t.members.map(m => m.id)));
    const teamMemberIds = new Set(team.members.map(m => m.id));
    return colaboradoresDisponiveis.filter(c => !assignedIds.has(c.id) || teamMemberIds.has(c.id));
  };

  const handleAddMember = () => {
    if (!selected || !selectedMember) return;
    const member = colaboradoresDisponiveis.find(c => c.id === selectedMember);
    if (!member) return;
    setTeams(prev => prev.map(t => t.name === selected.name ? { ...t, members: [...t.members, member] } : t));
    setSelected(prev => prev ? { ...prev, members: [...prev.members, member] } : prev);
    setSelectedMember("");
    toast({ title: `${member.nome} adicionado à equipa` });
  };

  const handleRemoveMember = (teamName: string, memberId: string) => {
    setTeams(prev => prev.map(t => t.name === teamName ? { ...t, members: t.members.filter(m => m.id !== memberId) } : t));
    setSelected(prev => prev ? { ...prev, members: prev.members.filter(m => m.id !== memberId) } : prev);
    toast({ title: "Membro removido da equipa" });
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
              <DialogDescription>Defina o nome e líder. Adicione membros depois.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-2">
              <div className="grid gap-2"><Label>Nome da Equipa</Label><Input placeholder="Equipa Foxtrot" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Líder</Label><Input placeholder="Nome do líder" value={form.leader} onChange={e => setForm(p => ({ ...p, leader: e.target.value }))} /></div>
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
              <div className="flex justify-between text-muted-foreground"><span>Membros</span><span className="text-foreground font-medium">{t.members.length}</span></div>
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
              {/* Members preview */}
              <div className="pt-2 border-t border-border/50 flex items-center justify-between">
                <div className="flex -space-x-1.5">
                  {t.members.slice(0, 4).map(m => (
                    <div key={m.id} className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-[8px] font-bold border-2 border-card">
                      {m.nome.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                  ))}
                  {t.members.length > 4 && <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground text-[8px] font-bold border-2 border-card">+{t.members.length - 4}</div>}
                </div>
                <Button variant="outline" size="sm" className="h-6 text-[10px] gap-1 px-2" onClick={() => { setSelected(t); setShowAddMember(true); }}>
                  <UserPlus className="h-3 w-3" /> Adicionar
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail dialog */}
      <Dialog open={showDetail} onOpenChange={setShowDetail}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{selected?.name}</DialogTitle><DialogDescription>Detalhes da equipa e membros.</DialogDescription></DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="space-y-2 text-sm">
                {[
                  { l: "Líder", v: selected.leader },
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
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-foreground">Membros ({selected.members.length})</h3>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1" onClick={() => { setShowDetail(false); setShowAddMember(true); }}>
                    <UserPlus className="h-3 w-3" /> Adicionar
                  </Button>
                </div>
                <div className="space-y-1.5">
                  {selected.members.map(m => (
                    <div key={m.id} className="flex items-center justify-between p-2 rounded-md border border-border text-xs">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-[8px] font-bold">
                          {m.nome.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <span className="font-medium text-foreground">{m.nome}</span>
                          <span className="block text-[10px] text-muted-foreground">{m.cargo}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-destructive" onClick={() => handleRemoveMember(selected.name, m.id)}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {selected.members.length === 0 && <p className="text-xs text-muted-foreground text-center py-2">Nenhum membro atribuído</p>}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Member dialog */}
      <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Membro — {selected?.name}</DialogTitle>
            <DialogDescription>Selecione um colaborador da empresa para adicionar à equipa.</DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Colaborador</Label>
                <Select value={selectedMember} onValueChange={setSelectedMember}>
                  <SelectTrigger><SelectValue placeholder="Selecionar colaborador" /></SelectTrigger>
                  <SelectContent>
                    {getAvailableMembers(selected)
                      .filter(c => !selected.members.some(m => m.id === c.id))
                      .map(c => (
                        <SelectItem key={c.id} value={c.id}>{c.nome} — {c.cargo}</SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddMember} disabled={!selectedMember} className="w-full gap-1.5">
                <UserPlus className="h-3.5 w-3.5" /> Adicionar à Equipa
              </Button>

              {/* Current members */}
              <div className="border-t border-border pt-3">
                <h4 className="text-xs font-semibold text-muted-foreground mb-2">Membros atuais</h4>
                <div className="space-y-1.5">
                  {selected.members.map(m => (
                    <div key={m.id} className="flex items-center justify-between p-2 rounded-md border border-border/50 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-[8px] font-bold">
                          {m.nome.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <span className="text-foreground">{m.nome}</span>
                        <Badge variant="secondary" className="text-[9px]">{m.cargo}</Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-destructive" onClick={() => handleRemoveMember(selected.name, m.id)}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit dialog */}
      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent>
          <DialogHeader><DialogTitle>Editar — {selected?.name}</DialogTitle><DialogDescription>Atualize os dados da equipa.</DialogDescription></DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-2"><Label>Nome</Label><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
            <div className="grid gap-2"><Label>Líder</Label><Input value={form.leader} onChange={e => setForm(p => ({ ...p, leader: e.target.value }))} /></div>
            <Button onClick={handleEdit} className="mt-2">Guardar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}