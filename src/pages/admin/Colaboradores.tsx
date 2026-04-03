import { useState } from "react";
import {
  UserPlus, Search, Copy, Check, Eye, EyeOff, MoreHorizontal,
  Mail, Shield, Clock, KeyRound, RefreshCw, Trash2, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
  DialogDescription, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface Colaborador {
  id: string;
  nome: string;
  email: string;
  cargo: "operador_campo" | "motorista" | "supervisor";
  status: "activo" | "pendente" | "revogado";
  senhaTemp: string;
  criadoEm: string;
  ultimoAcesso: string | null;
}

const cargoLabels: Record<string, string> = {
  operador_campo: "Operador de Campo",
  motorista: "Motorista",
  supervisor: "Supervisor",
};

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  activo: { label: "Activo", variant: "default" },
  pendente: { label: "Pendente", variant: "secondary" },
  revogado: { label: "Revogado", variant: "destructive" },
};

function generatePassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let pwd = "";
  for (let i = 0; i < 10; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
  return pwd;
}

const initialColaboradores: Colaborador[] = [
  { id: "C-001", nome: "João Mendes", email: "joao.mendes@empresa.ao", cargo: "motorista", status: "activo", senhaTemp: "Xk9mP2vB4z", criadoEm: "2024-11-10", ultimoAcesso: "2026-04-02" },
  { id: "C-002", nome: "Maria Silva", email: "maria.silva@empresa.ao", cargo: "operador_campo", status: "activo", senhaTemp: "Rw3nL8dF5q", criadoEm: "2024-12-05", ultimoAcesso: "2026-04-01" },
  { id: "C-003", nome: "Carlos Neto", email: "carlos.neto@empresa.ao", cargo: "supervisor", status: "activo", senhaTemp: "Ht7jY1cA9s", criadoEm: "2025-01-20", ultimoAcesso: "2026-03-30" },
  { id: "C-004", nome: "Ana Ferreira", email: "ana.ferreira@empresa.ao", cargo: "operador_campo", status: "pendente", senhaTemp: "Vb6kM4wE2x", criadoEm: "2026-03-28", ultimoAcesso: null },
  { id: "C-005", nome: "Pedro Santos", email: "pedro.santos@empresa.ao", cargo: "motorista", status: "revogado", senhaTemp: "Qn8pJ3hG7l", criadoEm: "2024-08-15", ultimoAcesso: "2025-12-10" },
];

export default function ColaboradoresPage() {
  const [colaboradores, setColaboradores] = useState<Colaborador[]>(initialColaboradores);
  const [search, setSearch] = useState("");
  const [filterCargo, setFilterCargo] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showCreate, setShowCreate] = useState(false);
  const [showCredentials, setShowCredentials] = useState<Colaborador | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const [newColab, setNewColab] = useState({ nome: "", email: "", cargo: "operador_campo" as string });

  const { toast } = useToast();

  const filtered = colaboradores.filter((c) => {
    const matchSearch = c.nome.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchCargo = filterCargo === "all" || c.cargo === filterCargo;
    const matchStatus = filterStatus === "all" || c.status === filterStatus;
    return matchSearch && matchCargo && matchStatus;
  });

  const activos = colaboradores.filter((c) => c.status === "activo").length;
  const pendentes = colaboradores.filter((c) => c.status === "pendente").length;

  const handleCreate = () => {
    if (!newColab.nome || !newColab.email) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    const senha = generatePassword();
    const novo: Colaborador = {
      id: `C-${String(colaboradores.length + 1).padStart(3, "0")}`,
      nome: newColab.nome,
      email: newColab.email,
      cargo: newColab.cargo as Colaborador["cargo"],
      status: "pendente",
      senhaTemp: senha,
      criadoEm: new Date().toISOString().split("T")[0],
      ultimoAcesso: null,
    };
    setColaboradores((prev) => [...prev, novo]);
    setShowCreate(false);
    setShowCredentials(novo);
    setNewColab({ nome: "", email: "", cargo: "operador_campo" });
    toast({ title: "Credenciais geradas com sucesso" });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRevoke = (id: string) => {
    setColaboradores((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "revogado" as const } : c))
    );
    toast({ title: "Acesso revogado" });
  };

  const handleRegenerate = (id: string) => {
    const newPwd = generatePassword();
    setColaboradores((prev) =>
      prev.map((c) => (c.id === id ? { ...c, senhaTemp: newPwd, status: "pendente" as const } : c))
    );
    const colab = colaboradores.find((c) => c.id === id);
    if (colab) setShowCredentials({ ...colab, senhaTemp: newPwd, status: "pendente" });
    toast({ title: "Nova senha gerada" });
  };

  return (
    <>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-foreground">Colaboradores</h1>
            <p className="text-xs text-muted-foreground">
              Gerar e gerir credenciais de acesso para os funcionários da empresa
            </p>
          </div>
          <Dialog open={showCreate} onOpenChange={setShowCreate}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <UserPlus className="h-3.5 w-3.5" />
                Gerar Credencial
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Gerar Credencial de Acesso</DialogTitle>
                <DialogDescription>
                  O sistema irá gerar uma senha temporária. O colaborador deverá alterá-la no primeiro acesso.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Nome Completo</Label>
                  <Input
                    placeholder="Nome do colaborador"
                    value={newColab.nome}
                    onChange={(e) => setNewColab((p) => ({ ...p, nome: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="email@empresa.ao"
                    value={newColab.email}
                    onChange={(e) => setNewColab((p) => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Cargo</Label>
                  <Select value={newColab.cargo} onValueChange={(v) => setNewColab((p) => ({ ...p, cargo: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="operador_campo">Operador de Campo</SelectItem>
                      <SelectItem value="motorista">Motorista</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleCreate} className="mt-2 gap-1.5">
                  <KeyRound className="h-3.5 w-3.5" />
                  Gerar Credencial
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total", value: colaboradores.length, icon: Users, color: "text-foreground", bg: "bg-muted" },
            { label: "Activos", value: activos, icon: Shield, color: "text-success", bg: "bg-success/10" },
            { label: "Pendentes", value: pendentes, icon: Clock, color: "text-warning", bg: "bg-warning/10" },
            { label: "Revogados", value: colaboradores.length - activos - pendentes, icon: Trash2, color: "text-destructive", bg: "bg-destructive/10" },
          ].map((s) => (
            <Card key={s.label} className="border-border/50">
              <CardContent className="flex items-center gap-3 p-3">
                <div className={`p-2 rounded-md ${s.bg}`}>
                  <s.icon className={`h-4 w-4 ${s.color}`} />
                </div>
                <div>
                  <span className={`text-xl font-bold ${s.color}`}>{s.value}</span>
                  <p className="text-[10px] text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome ou email..."
              className="pl-8 h-9 text-xs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={filterCargo} onValueChange={setFilterCargo}>
            <SelectTrigger className="w-full sm:w-40 h-9 text-xs"><SelectValue placeholder="Cargo" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os cargos</SelectItem>
              <SelectItem value="operador_campo">Operador de Campo</SelectItem>
              <SelectItem value="motorista">Motorista</SelectItem>
              <SelectItem value="supervisor">Supervisor</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-36 h-9 text-xs"><SelectValue placeholder="Estado" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="pendente">Pendente</SelectItem>
              <SelectItem value="revogado">Revogado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="border border-border rounded-md bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Nome</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell">Email</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Cargo</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Estado</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground hidden md:table-cell">Criado em</th>
                  <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground hidden lg:table-cell">Último Acesso</th>
                  <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((c) => {
                  const scfg = statusConfig[c.status];
                  return (
                    <tr key={c.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-4 py-2.5">
                        <div>
                          <span className="font-medium text-foreground">{c.nome}</span>
                          <span className="block sm:hidden text-[10px] text-muted-foreground">{c.email}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">{c.email}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{cargoLabels[c.cargo]}</td>
                      <td className="px-4 py-2.5">
                        <Badge variant={scfg.variant} className="text-[10px]">{scfg.label}</Badge>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">{c.criadoEm}</td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden lg:table-cell">{c.ultimoAcesso ?? "—"}</td>
                      <td className="px-4 py-2.5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="text-xs">
                            <DropdownMenuItem onClick={() => { setShowCredentials(c); setShowPassword(false); }}>
                              <Eye className="h-3.5 w-3.5 mr-2" />
                              Ver Credenciais
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRegenerate(c.id)}>
                              <RefreshCw className="h-3.5 w-3.5 mr-2" />
                              Regenerar Senha
                            </DropdownMenuItem>
                            {c.status !== "revogado" && (
                              <DropdownMenuItem className="text-destructive" onClick={() => handleRevoke(c.id)}>
                                <Trash2 className="h-3.5 w-3.5 mr-2" />
                                Revogar Acesso
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">Nenhum colaborador encontrado</div>
          )}
        </div>
      </div>

      {/* Credential detail dialog */}
      <Dialog open={!!showCredentials} onOpenChange={(open) => { if (!open) { setShowCredentials(null); setShowPassword(false); } }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-info" />
              Credenciais de Acesso
            </DialogTitle>
            <DialogDescription>
              Partilhe estas credenciais de forma segura com o colaborador.
            </DialogDescription>
          </DialogHeader>
          {showCredentials && (
            <div className="space-y-4 pt-2">
              <div className="space-y-1">
                <Label className="text-[10px] text-muted-foreground">Nome</Label>
                <p className="text-sm font-medium text-foreground">{showCredentials.nome}</p>
              </div>

              <div className="space-y-1">
                <Label className="text-[10px] text-muted-foreground">Email (login)</Label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-muted rounded px-2.5 py-1.5 text-xs font-mono text-foreground">
                    {showCredentials.email}
                  </code>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => handleCopy(showCredentials.email)}>
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-[10px] text-muted-foreground">Senha Temporária</Label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-muted rounded px-2.5 py-1.5 text-xs font-mono text-foreground">
                    {showPassword ? showCredentials.senhaTemp : "••••••••••"}
                  </code>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => handleCopy(showCredentials.senhaTemp)}>
                    {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                  </Button>
                </div>
              </div>

              <div className="rounded-md border border-warning/30 bg-warning/5 p-3">
                <p className="text-[11px] text-warning leading-relaxed">
                  O colaborador deverá alterar esta senha no primeiro acesso. As credenciais são válidas por 72 horas.
                </p>
              </div>

              <DialogFooter>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={() => {
                  const text = `Email: ${showCredentials.email}\nSenha: ${showCredentials.senhaTemp}`;
                  handleCopy(text);
                }}>
                  <Mail className="h-3.5 w-3.5" />
                  Copiar Tudo
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
