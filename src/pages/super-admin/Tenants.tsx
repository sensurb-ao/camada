import { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  MoreHorizontal,
  Signal,
  Users,
  Pause,
  Play,
  Eye,
  Copy,
  RefreshCw,
  KeyRound,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Save,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

interface TenantFull {
  id: string;
  name: string;
  adminEmail: string;
  plan: string;
  status: "activo" | "pendente" | "suspenso" | "cancelado";
  usersCount: number;
  sensorsCount: number;
  createdAt: string;
  generatedPassword: string;
  paymentStatus: "pago" | "pendente" | "vencido";
  lastPayment: string;
  nif: string;
  city: string;
}

const generatePassword = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%";
  let pwd = "Tmp$";
  for (let i = 0; i < 10; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
  return pwd;
};

const mockTenants: TenantFull[] = [
  { id: "t-001", name: "LuandaLimpa, Lda.", adminEmail: "admin@luandalimpa.ao", plan: "Empresarial", status: "activo", usersCount: 24, sensorsCount: 180, createdAt: "2024-01-15", generatedPassword: "Tmp$sEnsuRb#01", paymentStatus: "pago", lastPayment: "2026-03-28", nif: "5417892301", city: "Luanda" },
  { id: "t-002", name: "EcoRecolha Angola", adminEmail: "admin@ecorecolha.ao", plan: "Profissional", status: "activo", usersCount: 12, sensorsCount: 95, createdAt: "2024-03-20", generatedPassword: "Tmp$eCoR3c#02", paymentStatus: "pago", lastPayment: "2026-03-30", nif: "5423891042", city: "Luanda" },
  { id: "t-003", name: "CleanCity Benguela", adminEmail: "info@cleancity.ao", plan: "Base", status: "pendente", usersCount: 0, sensorsCount: 0, createdAt: "2025-03-28", generatedPassword: "Tmp$cLnCty#03", paymentStatus: "pendente", lastPayment: "—", nif: "5430012893", city: "Benguela" },
  { id: "t-004", name: "VerdeAngola, SA", adminEmail: "admin@verdeangola.ao", plan: "Profissional", status: "suspenso", usersCount: 8, sensorsCount: 42, createdAt: "2024-06-10", generatedPassword: "Tmp$vRdAng#04", paymentStatus: "vencido", lastPayment: "2026-02-15", nif: "5415678234", city: "Huambo" },
  { id: "t-005", name: "WasteControl Lobito", adminEmail: "admin@wastecontrol.ao", plan: "Empresarial", status: "activo", usersCount: 18, sensorsCount: 156, createdAt: "2024-02-05", generatedPassword: "Tmp$wStCtl#05", paymentStatus: "pago", lastPayment: "2026-03-25", nif: "5428901345", city: "Lobito" },
  { id: "t-006", name: "Limpa Huambo", adminEmail: "admin@limpahuambo.ao", plan: "Base", status: "activo", usersCount: 6, sensorsCount: 28, createdAt: "2024-08-12", generatedPassword: "Tmp$lMpHmb#06", paymentStatus: "pendente", lastPayment: "2026-02-28", nif: "5431234567", city: "Huambo" },
  { id: "t-007", name: "RecolhaPro Cabinda", adminEmail: "admin@recolhapro.ao", plan: "Profissional", status: "cancelado", usersCount: 0, sensorsCount: 0, createdAt: "2024-04-01", generatedPassword: "Tmp$rClPro#07", paymentStatus: "vencido", lastPayment: "2025-12-01", nif: "5419876543", city: "Cabinda" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-success/15 text-success" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning" },
  suspenso: { label: "Suspenso", className: "bg-destructive/15 text-destructive" },
  cancelado: { label: "Cancelado", className: "bg-muted text-muted-foreground" },
};

const paymentConfig: Record<string, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  pago: { label: "Pago", className: "bg-success/15 text-success", icon: CheckCircle2 },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning", icon: Clock },
  vencido: { label: "Vencido", className: "bg-destructive/15 text-destructive", icon: AlertCircle },
};

export default function TenantsPage() {
  const [tenants, setTenants] = useState(mockTenants);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailTenant, setDetailTenant] = useState<TenantFull | null>(null);
  const [newTenant, setNewTenant] = useState({ name: "", adminEmail: "", plan: "Base", nif: "", city: "" });
  const [newPassword, setNewPassword] = useState("");
  const { toast } = useToast();

  const filtered = tenants.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.adminEmail.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "todos" || t.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleCreateTenant = () => {
    if (!newTenant.name || !newTenant.adminEmail) {
      toast({ title: "Preencha todos os campos obrigatórios", variant: "destructive" });
      return;
    }
    const pwd = generatePassword();
    const tenant: TenantFull = {
      id: `t-${String(tenants.length + 1).padStart(3, "0")}`,
      name: newTenant.name,
      adminEmail: newTenant.adminEmail,
      plan: newTenant.plan,
      status: "pendente",
      usersCount: 0,
      sensorsCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
      generatedPassword: pwd,
      paymentStatus: "pendente",
      lastPayment: "—",
      nif: newTenant.nif,
      city: newTenant.city,
    };
    setTenants((prev) => [tenant, ...prev]);
    setNewPassword(pwd);
    setNewTenant({ name: "", adminEmail: "", plan: "Base", nif: "", city: "" });
    toast({ title: `Tenant "${tenant.name}" criado com credenciais geradas` });
  };

  const regeneratePassword = (id: string) => {
    const pwd = generatePassword();
    setTenants(prev => prev.map(t => t.id === id ? { ...t, generatedPassword: pwd } : t));
    if (detailTenant?.id === id) {
      setDetailTenant(prev => prev ? { ...prev, generatedPassword: pwd } : null);
    }
    toast({ title: "Nova senha gerada com sucesso" });
  };

  const toggleStatus = (id: string, action: "suspender" | "activar") => {
    setTenants((prev) =>
      prev.map((t) => t.id === id ? { ...t, status: (action === "suspender" ? "suspenso" : "activo") as TenantFull["status"] } : t)
    );
    toast({ title: `Tenant ${action === "suspender" ? "suspenso" : "activado"} com sucesso` });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copiado para a área de transferência" });
  };

  const stats = {
    total: tenants.length,
    activos: tenants.filter((t) => t.status === "activo").length,
    suspensos: tenants.filter((t) => t.status === "suspenso").length,
    pendentes: tenants.filter((t) => t.status === "pendente").length,
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">Gestão de Tenants</h1>
          <p className="text-xs text-muted-foreground">Criar, gerir credenciais e monitorar empresas clientes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) setNewPassword(""); }}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" /> Novo Tenant
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4 text-info" /> Registar Novo Tenant
              </DialogTitle>
              <DialogDescription className="text-xs">As credenciais de acesso serão geradas automaticamente.</DialogDescription>
            </DialogHeader>
            {!newPassword ? (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Nome da Empresa *</Label>
                    <Input placeholder="Ex: LuandaLimpa, Lda." value={newTenant.name} onChange={(e) => setNewTenant((p) => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">NIF</Label>
                    <Input placeholder="Nº contribuinte" value={newTenant.nif} onChange={(e) => setNewTenant((p) => ({ ...p, nif: e.target.value }))} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Email do Admin *</Label>
                    <Input type="email" placeholder="admin@empresa.ao" value={newTenant.adminEmail} onChange={(e) => setNewTenant((p) => ({ ...p, adminEmail: e.target.value }))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Cidade</Label>
                    <Input placeholder="Localidade" value={newTenant.city} onChange={(e) => setNewTenant((p) => ({ ...p, city: e.target.value }))} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Plano</Label>
                  <Select value={newTenant.plan} onValueChange={(v) => setNewTenant((p) => ({ ...p, plan: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Base">Base</SelectItem>
                      <SelectItem value="Profissional">Profissional</SelectItem>
                      <SelectItem value="Empresarial">Empresarial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleCreateTenant} className="w-full gap-1.5">
                  <KeyRound className="h-3.5 w-3.5" /> Criar e Gerar Credenciais
                </Button>
              </div>
            ) : (
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-lg bg-success/5 border border-success/20 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-sm font-semibold text-foreground">Tenant criado com sucesso!</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Email de acesso</p>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono text-foreground">{newTenant.adminEmail || tenants[0]?.adminEmail}</code>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(tenants[0]?.adminEmail || "")}>
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Senha gerada</p>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono text-foreground bg-muted px-2 py-1 rounded">{newPassword}</code>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => copyToClipboard(newPassword)}>
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground">⚠️ Guarde estas credenciais. A senha será solicitada para alteração no primeiro login.</p>
                </div>
                <Button variant="outline" className="w-full" onClick={() => { setDialogOpen(false); setNewPassword(""); }}>
                  Fechar
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total", value: stats.total, color: "text-foreground" },
          { label: "Activos", value: stats.activos, color: "text-success" },
          { label: "Pendentes", value: stats.pendentes, color: "text-warning" },
          { label: "Suspensos", value: stats.suspensos, color: "text-destructive" },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-3 text-center">
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Pesquisar por nome ou email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 h-9 text-xs" />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos</SelectItem>
            <SelectItem value="activo">Activos</SelectItem>
            <SelectItem value="pendente">Pendentes</SelectItem>
            <SelectItem value="suspenso">Suspensos</SelectItem>
            <SelectItem value="cancelado">Cancelados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left px-4 py-2.5 font-medium">Empresa</th>
                  <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Plano</th>
                  <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Utilizadores</th>
                  <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                  <th className="text-center px-4 py-2.5 font-medium hidden lg:table-cell">Pagamento</th>
                  <th className="text-center px-4 py-2.5 font-medium w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const payCfg = paymentConfig[t.paymentStatus];
                  const PayIcon = payCfg.icon;
                  return (
                    <tr key={t.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{t.name}</p>
                        <p className="text-[10px] text-muted-foreground">{t.adminEmail}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{t.plan}</td>
                      <td className="px-4 py-3 text-center hidden md:table-cell">{t.usersCount}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[t.status]?.className}`}>
                          {statusConfig[t.status]?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center hidden lg:table-cell">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${payCfg.className}`}>
                          <PayIcon className="h-3 w-3" /> {payCfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="p-1 rounded hover:bg-muted transition-colors">
                              <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setDetailTenant(t)}>
                              <Eye className="h-3.5 w-3.5 mr-2" /> Ver Detalhes
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => regeneratePassword(t.id)}>
                              <RefreshCw className="h-3.5 w-3.5 mr-2" /> Regenerar Senha
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {t.status === "activo" && (
                              <DropdownMenuItem onClick={() => toggleStatus(t.id, "suspender")} className="text-destructive">
                                <Pause className="h-3.5 w-3.5 mr-2" /> Suspender
                              </DropdownMenuItem>
                            )}
                            {t.status === "suspenso" && (
                              <DropdownMenuItem onClick={() => toggleStatus(t.id, "activar")} className="text-success">
                                <Play className="h-3.5 w-3.5 mr-2" /> Reactivar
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
            <div className="text-center py-8 text-xs text-muted-foreground">Nenhum tenant encontrado.</div>
          )}
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={!!detailTenant} onOpenChange={() => setDetailTenant(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-sm flex items-center gap-2">
              <Building2 className="h-4 w-4 text-info" /> {detailTenant?.name}
            </DialogTitle>
            <DialogDescription className="text-xs">Detalhes, credenciais e estado de pagamento</DialogDescription>
          </DialogHeader>
          {detailTenant && (
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-muted-foreground">NIF</p>
                  <p className="font-medium text-foreground">{detailTenant.nif || "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cidade</p>
                  <p className="font-medium text-foreground">{detailTenant.city || "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Plano</p>
                  <p className="font-medium text-foreground">{detailTenant.plan}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Estado</p>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[detailTenant.status]?.className}`}>
                    {statusConfig[detailTenant.status]?.label}
                  </span>
                </div>
                <div>
                  <p className="text-muted-foreground">Utilizadores</p>
                  <p className="font-medium text-foreground">{detailTenant.usersCount}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Sensores</p>
                  <p className="font-medium text-foreground">{detailTenant.sensorsCount}</p>
                </div>
              </div>

              {/* Credentials */}
              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <KeyRound className="h-3.5 w-3.5 text-warning" /> Credenciais de Acesso
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <div className="flex items-center gap-1">
                      <code className="font-mono text-foreground">{detailTenant.adminEmail}</code>
                      <Button variant="ghost" size="sm" className="h-5 w-5 p-0" onClick={() => copyToClipboard(detailTenant.adminEmail)}>
                        <Copy className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Senha</p>
                    <div className="flex items-center gap-1">
                      <code className="font-mono text-foreground bg-muted px-1.5 py-0.5 rounded">{detailTenant.generatedPassword}</code>
                      <Button variant="ghost" size="sm" className="h-5 w-5 p-0" onClick={() => copyToClipboard(detailTenant.generatedPassword)}>
                        <Copy className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="text-xs h-7 gap-1" onClick={() => regeneratePassword(detailTenant.id)}>
                  <RefreshCw className="h-3 w-3" /> Regenerar Senha
                </Button>
              </div>

              {/* Payment */}
              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <CreditCard className="h-3.5 w-3.5 text-info" /> Estado de Pagamento
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-muted-foreground">Estado</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${paymentConfig[detailTenant.paymentStatus]?.className}`}>
                      {paymentConfig[detailTenant.paymentStatus]?.label}
                    </span>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Último Pagamento</p>
                    <p className="font-medium text-foreground">{detailTenant.lastPayment}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" size="sm" className="text-xs" onClick={() => setDetailTenant(null)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
