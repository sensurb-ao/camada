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
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
} from "@/components/ui/dropdown-menu";
import type { Tenant } from "@/types/auth";
import { useToast } from "@/hooks/use-toast";

const mockTenants: Tenant[] = [
  { id: "t-001", name: "LuandaLimpa, Lda.", status: "activo", plan: "Empresarial", usersCount: 24, sensorsCount: 180, createdAt: "2024-01-15", adminEmail: "admin@luandalimpa.ao" },
  { id: "t-002", name: "EcoRecolha Angola", status: "activo", plan: "Profissional", usersCount: 12, sensorsCount: 95, createdAt: "2024-03-20", adminEmail: "admin@ecorecolha.ao" },
  { id: "t-003", name: "CleanCity Benguela", status: "pendente", plan: "Base", usersCount: 0, sensorsCount: 0, createdAt: "2025-03-28", adminEmail: "info@cleancity.ao" },
  { id: "t-004", name: "VerdeAngola, SA", status: "suspenso", plan: "Profissional", usersCount: 8, sensorsCount: 42, createdAt: "2024-06-10", adminEmail: "admin@verdeangola.ao" },
  { id: "t-005", name: "WasteControl Lobito", status: "activo", plan: "Empresarial", usersCount: 18, sensorsCount: 156, createdAt: "2024-02-05", adminEmail: "admin@wastecontrol.ao" },
  { id: "t-006", name: "Limpa Huambo", status: "activo", plan: "Base", usersCount: 6, sensorsCount: 28, createdAt: "2024-08-12", adminEmail: "admin@limpahuambo.ao" },
  { id: "t-007", name: "RecolhaPro Cabinda", status: "cancelado", plan: "Profissional", usersCount: 0, sensorsCount: 0, createdAt: "2024-04-01", adminEmail: "admin@recolhapro.ao" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-success/15 text-success" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning" },
  suspenso: { label: "Suspenso", className: "bg-destructive/15 text-destructive" },
  cancelado: { label: "Cancelado", className: "bg-muted text-muted-foreground" },
};

export default function TenantsPage() {
  const [tenants, setTenants] = useState(mockTenants);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTenant, setNewTenant] = useState({ name: "", adminEmail: "", plan: "Base" });
  const { toast } = useToast();

  const filtered = tenants.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.adminEmail.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "todos" || t.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleCreateTenant = () => {
    if (!newTenant.name || !newTenant.adminEmail) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    const tenant: Tenant = {
      id: `t-${String(tenants.length + 1).padStart(3, "0")}`,
      name: newTenant.name,
      adminEmail: newTenant.adminEmail,
      plan: newTenant.plan,
      status: "pendente",
      usersCount: 0,
      sensorsCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setTenants((prev) => [tenant, ...prev]);
    setNewTenant({ name: "", adminEmail: "", plan: "Base" });
    setDialogOpen(false);
    toast({ title: `Tenant "${tenant.name}" criado com sucesso` });
  };

  const toggleStatus = (id: string, action: "suspender" | "activar") => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: action === "suspender" ? "suspenso" : "activo" } as Tenant : t,
      ),
    );
    toast({ title: `Tenant ${action === "suspender" ? "suspenso" : "activado"} com sucesso` });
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
          <p className="text-xs text-muted-foreground">Criar, suspender e gerir empresas clientes</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Novo Tenant
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4 text-info" />
                Registar Novo Tenant
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label className="text-xs">Nome da Empresa</Label>
                <Input
                  placeholder="Ex: LuandaLimpa, Lda."
                  value={newTenant.name}
                  onChange={(e) => setNewTenant((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Email do Administrador</Label>
                <Input
                  type="email"
                  placeholder="admin@empresa.ao"
                  value={newTenant.adminEmail}
                  onChange={(e) => setNewTenant((p) => ({ ...p, adminEmail: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Plano</Label>
                <Select
                  value={newTenant.plan}
                  onValueChange={(v) => setNewTenant((p) => ({ ...p, plan: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Base">Base</SelectItem>
                    <SelectItem value="Profissional">Profissional</SelectItem>
                    <SelectItem value="Empresarial">Empresarial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleCreateTenant} className="w-full">
                Criar Tenant
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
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
          <Input
            placeholder="Pesquisar por nome ou email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-9 text-xs"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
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
                  <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">
                    <Users className="h-3 w-3 inline mr-1" />Utilizadores
                  </th>
                  <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">
                    <Signal className="h-3 w-3 inline mr-1" />Sensores
                  </th>
                  <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                  <th className="text-center px-4 py-2.5 font-medium w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{t.name}</p>
                      <p className="text-[10px] text-muted-foreground">{t.adminEmail}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{t.plan}</td>
                    <td className="px-4 py-3 text-center hidden md:table-cell">{t.usersCount}</td>
                    <td className="px-4 py-3 text-center hidden md:table-cell">{t.sensorsCount}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[t.status]?.className}`}>
                        {statusConfig[t.status]?.label}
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
                          {t.status === "activo" && (
                            <DropdownMenuItem onClick={() => toggleStatus(t.id, "suspender")} className="text-destructive">
                              <Pause className="h-3.5 w-3.5 mr-2" />
                              Suspender
                            </DropdownMenuItem>
                          )}
                          {t.status === "suspenso" && (
                            <DropdownMenuItem onClick={() => toggleStatus(t.id, "activar")} className="text-success">
                              <Play className="h-3.5 w-3.5 mr-2" />
                              Reactivar
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-8 text-xs text-muted-foreground">
              Nenhum tenant encontrado.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
