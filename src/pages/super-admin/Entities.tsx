import { useState } from "react";
import {
  Landmark,
  Plus,
  Search,
  Edit,
  Trash2,
  Users,
  Shield,
  Eye,
  Save,
  UserPlus,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

// ─── Mock Data ────────────────────────────────────────────────────
const mockEntities = [
  { id: "e1", name: "LuandaLimpa, Lda.", nif: "5417892301", city: "Luanda", status: "activo", admins: 2, employees: 24, sensors: 180 },
  { id: "e2", name: "EcoRecolha Angola", nif: "5423891042", city: "Luanda", status: "activo", admins: 1, employees: 12, sensors: 95 },
  { id: "e3", name: "CleanCity Benguela", nif: "5430012893", city: "Benguela", status: "pendente", admins: 0, employees: 0, sensors: 0 },
  { id: "e4", name: "VerdeAngola, SA", nif: "5415678234", city: "Huambo", status: "suspenso", admins: 1, employees: 8, sensors: 42 },
  { id: "e5", name: "WasteControl Lobito", nif: "5428901345", city: "Lobito", status: "activo", admins: 2, employees: 18, sensors: 156 },
];

const mockSuperAdmins = [
  { id: "sa1", name: "João Ferreira", email: "joao@sensurb.ao", entities: ["LuandaLimpa, Lda.", "EcoRecolha Angola"] },
  { id: "sa2", name: "Maria Santos", email: "maria@sensurb.ao", entities: ["WasteControl Lobito"] },
  { id: "sa3", name: "Carlos Neto", email: "carlos@sensurb.ao", entities: [] },
];

const mockDoA = [
  { role: "Super Admin", action: "Criar Entidade", limit: "Sem limite", approved: true },
  { role: "Super Admin", action: "Suspender Entidade", limit: "Sem limite", approved: true },
  { role: "Admin", action: "Criar Utilizador", limit: "Até 50/entidade", approved: true },
  { role: "Admin", action: "Gerar Credenciais", limit: "Até 50/entidade", approved: true },
  { role: "Gestor", action: "Aprovar Recolha", limit: "Até 500.000 AOA", approved: true },
  { role: "Gestor", action: "Modificar Rota", limit: "Dentro da zona", approved: false },
  { role: "Operador", action: "Registar Incidente", limit: "Sem limite", approved: true },
  { role: "Operador", action: "Cancelar Recolha", limit: "Não permitido", approved: false },
];

const entityStatusConfig: Record<string, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-success/15 text-success" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning" },
  suspenso: { label: "Suspenso", className: "bg-destructive/15 text-destructive" },
};

export default function EntitiesPage() {
  const [entityDialogOpen, setEntityDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntities = mockEntities.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold text-foreground">Gestão de Entidades</h1>
        <p className="text-xs text-muted-foreground">
          CRUD de entidades subsidiárias, atribuição de administradores e delegação de autoridade
        </p>
      </div>

      <Tabs defaultValue="entities" className="space-y-4">
        <TabsList className="h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="entities" className="text-xs gap-1.5">
            <Landmark className="h-3.5 w-3.5" /> Entidades (RF1)
          </TabsTrigger>
          <TabsTrigger value="admins" className="text-xs gap-1.5">
            <Shield className="h-3.5 w-3.5" /> Super Admins (RF2)
          </TabsTrigger>
          <TabsTrigger value="doa" className="text-xs gap-1.5">
            <Users className="h-3.5 w-3.5" /> Delegação de Autoridade (RF3)
          </TabsTrigger>
        </TabsList>

        {/* ═══ TAB 1: Entidades ═══ */}
        <TabsContent value="entities" className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Pesquisar entidades..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-8 w-48 sm:w-64 pl-8 text-xs"
              />
            </div>
            <Dialog open={entityDialogOpen} onOpenChange={setEntityDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="text-xs h-8">
                  <Plus className="h-3 w-3 mr-1" /> Nova Entidade
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-sm">Criar Nova Entidade</DialogTitle>
                  <DialogDescription className="text-xs">
                    Registar uma nova empresa de recolha de resíduos
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Nome da Empresa</Label>
                      <Input placeholder="Nome completo" className="h-9 text-xs" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">NIF</Label>
                      <Input placeholder="Nº contribuinte" className="h-9 text-xs" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Cidade</Label>
                      <Input placeholder="Localidade" className="h-9 text-xs" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Email Admin</Label>
                      <Input type="email" placeholder="admin@empresa.ao" className="h-9 text-xs" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Endereço</Label>
                    <Input placeholder="Endereço completo" className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Plano Inicial</Label>
                    <Select defaultValue="base">
                      <SelectTrigger className="h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="base" className="text-xs">Base</SelectItem>
                        <SelectItem value="profissional" className="text-xs">Profissional</SelectItem>
                        <SelectItem value="empresarial" className="text-xs">Empresarial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" size="sm" className="text-xs" onClick={() => setEntityDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button size="sm" className="text-xs">
                    <Save className="h-3 w-3 mr-1" /> Criar Entidade
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="text-left px-4 py-2.5 font-medium">Empresa</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Cidade</th>
                      <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Admins</th>
                      <th className="text-center px-4 py-2.5 font-medium hidden md:table-cell">Colaboradores</th>
                      <th className="text-center px-4 py-2.5 font-medium hidden lg:table-cell">Sensores</th>
                      <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                      <th className="text-center px-4 py-2.5 font-medium">Acções</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEntities.map((ent) => (
                      <tr key={ent.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2.5">
                          <p className="font-medium text-foreground">{ent.name}</p>
                          <p className="text-[10px] text-muted-foreground">NIF: {ent.nif}</p>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">{ent.city}</td>
                        <td className="px-4 py-2.5 text-center hidden md:table-cell">{ent.admins}</td>
                        <td className="px-4 py-2.5 text-center hidden md:table-cell">{ent.employees}</td>
                        <td className="px-4 py-2.5 text-center hidden lg:table-cell">{ent.sensors}</td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${entityStatusConfig[ent.status]?.className}`}>
                            {entityStatusConfig[ent.status]?.label}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Ver detalhes">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Editar">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive hover:text-destructive" title="Eliminar">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ═══ TAB 2: Super Admins Assignment ═══ */}
        <TabsContent value="admins" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Atribuição de Super Admins (RF2)</h2>
              <p className="text-[11px] text-muted-foreground">Vincular administradores a entidades subsidiárias</p>
            </div>
            <Button size="sm" className="text-xs h-8" variant="outline">
              <UserPlus className="h-3 w-3 mr-1" /> Atribuir Admin
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {mockSuperAdmins.map((admin) => (
              <Card key={admin.id} className="border-border/50">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">{admin.name}</p>
                      <p className="text-[10px] text-muted-foreground">{admin.email}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground mb-1.5">Entidades atribuídas:</p>
                    {admin.entities.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {admin.entities.map((e) => (
                          <Badge key={e} variant="secondary" className="text-[10px] font-normal gap-1">
                            {e}
                            <X className="h-2.5 w-2.5 cursor-pointer hover:text-destructive" />
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-muted-foreground italic">Nenhuma entidade atribuída</p>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="text-xs h-7 w-full">
                    <Plus className="h-3 w-3 mr-1" /> Adicionar Entidade
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ═══ TAB 3: DoA ═══ */}
        <TabsContent value="doa" className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Delegação de Autoridade (RF3)</h2>
            <p className="text-[11px] text-muted-foreground">
              Matriz de permissões de aprovação e limites por role e acção
            </p>
          </div>

          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="text-left px-4 py-2.5 font-medium">Role</th>
                      <th className="text-left px-4 py-2.5 font-medium">Acção</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Limite</th>
                      <th className="text-center px-4 py-2.5 font-medium">Aprovado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockDoA.map((row, i) => (
                      <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2.5">
                          <Badge variant="outline" className="text-[10px] font-normal">{row.role}</Badge>
                        </td>
                        <td className="px-4 py-2.5 font-medium text-foreground">{row.action}</td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">{row.limit}</td>
                        <td className="px-4 py-2.5 text-center">
                          <Switch defaultChecked={row.approved} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button size="sm" className="text-xs h-8">
              <Save className="h-3 w-3 mr-1" /> Guardar Matriz DoA
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
