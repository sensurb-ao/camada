import { useState } from "react";
import {
  Users,
  Plus,
  Search,
  MoreHorizontal,
  UserX,
  UserCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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
import type { TenantUser } from "@/types/auth";
import { useToast } from "@/hooks/use-toast";

const mockUsers: TenantUser[] = [
  { id: "u-001", name: "Carlos Mendes", email: "carlos@luandalimpa.ao", role: "tenant_admin", tenantId: "t-001", tenantName: "LuandaLimpa, Lda.", status: "activo", createdAt: "2024-01-15", lastLogin: "2025-03-30" },
  { id: "u-002", name: "Ana Ferreira", email: "ana@luandalimpa.ao", role: "gestor_operacoes", tenantId: "t-001", tenantName: "LuandaLimpa, Lda.", status: "activo", createdAt: "2024-02-10", lastLogin: "2025-03-29" },
  { id: "u-003", name: "João Silva", email: "joao@luandalimpa.ao", role: "operador_campo", tenantId: "t-001", tenantName: "LuandaLimpa, Lda.", status: "activo", createdAt: "2024-03-05", lastLogin: "2025-03-30" },
  { id: "u-004", name: "Maria Santos", email: "maria@ecorecolha.ao", role: "tenant_admin", tenantId: "t-002", tenantName: "EcoRecolha Angola", status: "activo", createdAt: "2024-03-20", lastLogin: "2025-03-28" },
  { id: "u-005", name: "Pedro Neto", email: "pedro@ecorecolha.ao", role: "gestor_operacoes", tenantId: "t-002", tenantName: "EcoRecolha Angola", status: "inactivo", createdAt: "2024-04-15", lastLogin: "2025-02-10" },
  { id: "u-006", name: "Sofia Tavares", email: "sofia@wastecontrol.ao", role: "tenant_admin", tenantId: "t-005", tenantName: "WasteControl Lobito", status: "activo", createdAt: "2024-02-05", lastLogin: "2025-03-30" },
  { id: "u-007", name: "Miguel Costa", email: "miguel@wastecontrol.ao", role: "visualizador", tenantId: "t-005", tenantName: "WasteControl Lobito", status: "activo", createdAt: "2024-09-18", lastLogin: "2025-03-25" },
];

const roleLabels: Record<string, string> = {
  tenant_admin: "Admin",
  gestor_operacoes: "Gestor Op.",
  operador_campo: "Operador",
  visualizador: "Visualizador",
};

const tenantOptions = [
  { id: "t-001", name: "LuandaLimpa, Lda." },
  { id: "t-002", name: "EcoRecolha Angola" },
  { id: "t-005", name: "WasteControl Lobito" },
  { id: "t-006", name: "Limpa Huambo" },
];

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers);
  const [search, setSearch] = useState("");
  const [filterTenant, setFilterTenant] = useState("todos");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "operador_campo" as TenantUser["role"],
    tenantId: "",
  });
  const { toast } = useToast();

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesTenant = filterTenant === "todos" || u.tenantId === filterTenant;
    return matchesSearch && matchesTenant;
  });

  const handleCreate = () => {
    if (!newUser.name || !newUser.email || !newUser.tenantId) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    const tenant = tenantOptions.find((t) => t.id === newUser.tenantId);
    const user: TenantUser = {
      id: `u-${String(users.length + 1).padStart(3, "0")}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      tenantId: newUser.tenantId,
      tenantName: tenant?.name ?? "",
      status: "activo",
      createdAt: new Date().toISOString().split("T")[0],
      lastLogin: "-",
    };
    setUsers((prev) => [user, ...prev]);
    setNewUser({ name: "", email: "", role: "operador_campo", tenantId: "" });
    setDialogOpen(false);
    toast({ title: `Utilizador "${user.name}" criado com sucesso` });
  };

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "activo" ? "inactivo" : "activo" } as TenantUser
          : u,
      ),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">Gestão de Utilizadores</h1>
          <p className="text-xs text-muted-foreground">
            Registar e gerir utilizadores de todos os tenants
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Novo Utilizador
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base">
                <Users className="h-4 w-4 text-info" />
                Registar Utilizador
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label className="text-xs">Tenant (Empresa)</Label>
                <Select
                  value={newUser.tenantId}
                  onValueChange={(v) => setNewUser((p) => ({ ...p, tenantId: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar empresa" />
                  </SelectTrigger>
                  <SelectContent>
                    {tenantOptions.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Nome Completo</Label>
                <Input
                  placeholder="Ex: João Silva"
                  value={newUser.name}
                  onChange={(e) => setNewUser((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Email</Label>
                <Input
                  type="email"
                  placeholder="utilizador@empresa.ao"
                  value={newUser.email}
                  onChange={(e) => setNewUser((p) => ({ ...p, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Perfil</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(v) => setNewUser((p) => ({ ...p, role: v as TenantUser["role"] }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tenant_admin">Administrador</SelectItem>
                    <SelectItem value="gestor_operacoes">Gestor de Operações</SelectItem>
                    <SelectItem value="operador_campo">Operador de Campo</SelectItem>
                    <SelectItem value="visualizador">Visualizador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleCreate} className="w-full">
                Criar Utilizador
              </Button>
            </div>
          </DialogContent>
        </Dialog>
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
        <Select value={filterTenant} onValueChange={setFilterTenant}>
          <SelectTrigger className="w-full sm:w-44 h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os Tenants</SelectItem>
            {tenantOptions.map((t) => (
              <SelectItem key={t.id} value={t.id}>
                {t.name}
              </SelectItem>
            ))}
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
                  <th className="text-left px-4 py-2.5 font-medium">Nome</th>
                  <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Empresa</th>
                  <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Perfil</th>
                  <th className="text-center px-4 py-2.5 font-medium hidden lg:table-cell">Último Login</th>
                  <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{u.name}</p>
                      <p className="text-[10px] text-muted-foreground">{u.email}</p>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{u.tenantName}</td>
                    <td className="px-4 py-3 text-center hidden md:table-cell">
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-info/10 text-info text-[10px] font-medium">
                        {roleLabels[u.role]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground hidden lg:table-cell">
                      {u.lastLogin}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          u.status === "activo"
                            ? "bg-success/15 text-success"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {u.status === "activo" ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1 rounded hover:bg-muted transition-colors">
                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toggleUserStatus(u.id)}>
                            {u.status === "activo" ? (
                              <>
                                <UserX className="h-3.5 w-3.5 mr-2 text-destructive" />
                                Desactivar
                              </>
                            ) : (
                              <>
                                <UserCheck className="h-3.5 w-3.5 mr-2 text-success" />
                                Activar
                              </>
                            )}
                          </DropdownMenuItem>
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
              Nenhum utilizador encontrado.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
