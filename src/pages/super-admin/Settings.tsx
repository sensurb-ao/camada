import { useState } from "react";
import {
  Palette,
  Building2,
  SlidersHorizontal,
  KeyRound,
  Plug,
  BellRing,
  Upload,
  Globe,
  Facebook,
  Linkedin,
  Save,
  Plus,
  Send,
  RefreshCw,
  Ban,
  Eye,
  EyeOff,
  Copy,
  Shield,
  Lock,
  Zap,
  Link2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Mail,
  MessageSquare,
  Smartphone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

// ─── Mock Data ────────────────────────────────────────────────────
const mockCredentials = [
  { id: "c1", name: "Ana Rodrigues", email: "ana@luandalimpa.ao", role: "Admin", status: "activo", created: "2025-03-01", lastLogin: "2025-03-30" },
  { id: "c2", name: "Carlos Mendes", email: "carlos@ecorecolha.ao", role: "Gestor", status: "pendente", created: "2025-03-28", lastLogin: "-" },
  { id: "c3", name: "Maria Silva", email: "maria@cleancity.ao", role: "Super Admin", status: "expirado", created: "2025-02-15", lastLogin: "-" },
];

const mockIntegrations = [
  { name: "ERP Primavera", status: "connected", lastSync: "Há 2h", icon: Zap },
  { name: "SAP Business One", status: "disconnected", lastSync: "-", icon: Plug },
  { name: "Gateway de Pagamento", status: "connected", lastSync: "Há 30min", icon: Link2 },
  { name: "Google Maps API", status: "connected", lastSync: "Activo", icon: Globe },
];

const mockNotificationTypes = [
  { id: "n1", type: "Contentor Cheio", email: true, sms: false, push: true },
  { id: "n2", type: "Incidente de Segurança", email: true, sms: true, push: true },
  { id: "n3", type: "Pagamento em Atraso", email: true, sms: false, push: false },
  { id: "n4", type: "Sensor Offline", email: true, sms: false, push: true },
  { id: "n5", type: "Manutenção Agendada", email: true, sms: false, push: false },
];

const credStatusConfig: Record<string, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-success/15 text-success" },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning" },
  expirado: { label: "Expirado", className: "bg-destructive/15 text-destructive" },
};

const integrationStatusConfig: Record<string, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  connected: { label: "Conectado", className: "text-success", icon: CheckCircle2 },
  disconnected: { label: "Desconectado", className: "text-destructive", icon: XCircle },
};

// ─── Main Component ───────────────────────────────────────────────
export default function SuperAdminSettings() {
  const [newCredOpen, setNewCredOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  // Identity form state
  const [brandColors, setBrandColors] = useState({ primary: "#10B981", secondary: "#1E293B" });
  const [entityProfile, setEntityProfile] = useState({
    name: "Sensurb Angola, SA",
    nif: "5417892301",
    address: "Rua da Missão, 123 - Luanda",
    phone: "+244 923 456 789",
    email: "info@sensurb.ao",
    description: "Plataforma líder de gestão inteligente de resíduos sólidos em Angola.",
    facebook: "",
    linkedin: "",
  });
  const [customTerms, setCustomTerms] = useState({ contentor: "Contentor", rota: "Rota de Recolha", equipa: "Equipa de Campo" });
  const [savedFeedback, setSavedFeedback] = useState("");

  const handleSave = (section: string) => {
    setSavedFeedback(section);
    setTimeout(() => setSavedFeedback(""), 2000);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold text-foreground">Centro de Comando</h1>
        <p className="text-xs text-muted-foreground">
          Identidade corporativa, acessos, integrações e parâmetros globais da plataforma
        </p>
      </div>

      <Tabs defaultValue="identity" className="space-y-4">
        <TabsList className="h-auto flex-wrap gap-1 bg-muted/50 p-1">
          <TabsTrigger value="identity" className="text-xs gap-1.5">
            <Palette className="h-3.5 w-3.5" /> Identidade
          </TabsTrigger>
          <TabsTrigger value="access" className="text-xs gap-1.5">
            <KeyRound className="h-3.5 w-3.5" /> Acesso
          </TabsTrigger>
          <TabsTrigger value="system" className="text-xs gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Parâmetros
          </TabsTrigger>
          <TabsTrigger value="integrations" className="text-xs gap-1.5">
            <Plug className="h-3.5 w-3.5" /> Integrações
          </TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs gap-1.5">
            <BellRing className="h-3.5 w-3.5" /> Notificações
          </TabsTrigger>
        </TabsList>

        {/* ═══ TAB 1: Identidade Corporativa ═══ */}
        <TabsContent value="identity" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Branding */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Palette className="h-4 w-4 text-primary" />
                  Branding & White-label
                </CardTitle>
                <CardDescription className="text-xs">Personalização visual da plataforma</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs">Logótipo Principal</Label>
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 rounded-lg border border-border flex items-center justify-center bg-white p-1.5">
                      <img src="/logo.png" alt="Sensurb" className="h-full w-full object-contain" />
                    </div>
                    <div className="space-y-1">
                      <Button variant="outline" size="sm" className="text-xs h-8">
                        <Upload className="h-3 w-3 mr-1" /> Carregar Logo
                      </Button>
                      <p className="text-[10px] text-muted-foreground">PNG, SVG - máx 2MB</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Favicon</Label>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md border border-border flex items-center justify-center bg-white p-1">
                      <img src="/favicon.png" alt="Favicon Sensurb" className="h-full w-full object-contain" />
                    </div>
                    <Button variant="outline" size="sm" className="text-xs h-8">Carregar Favicon</Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Cor Primária</Label>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-md border border-border" style={{ backgroundColor: brandColors.primary }} />
                      <Input value={brandColors.primary} onChange={(e) => setBrandColors(p => ({ ...p, primary: e.target.value }))} className="h-8 text-xs flex-1" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Cor Secundária</Label>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-md border border-border" style={{ backgroundColor: brandColors.secondary }} />
                      <Input value={brandColors.secondary} onChange={(e) => setBrandColors(p => ({ ...p, secondary: e.target.value }))} className="h-8 text-xs flex-1" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Imagem de Capa/Fundo</Label>
                  <div className="h-20 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted/20">
                    <div className="text-center">
                      <Upload className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
                      <p className="text-[10px] text-muted-foreground">Arrastar ou clicar para enviar</p>
                    </div>
                  </div>
                </div>
                <Button size="sm" className="text-xs h-8 w-full" onClick={() => handleSave("branding")}>
                  <Save className="h-3 w-3 mr-1" /> {savedFeedback === "branding" ? "✓ Guardado!" : "Guardar Branding"}
                </Button>
              </CardContent>
            </Card>

            {/* Entity Profile */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-info" />
                  Perfil da Entidade
                </CardTitle>
                <CardDescription className="text-xs">Dados cadastrais e contactos oficiais</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Nome da Entidade</Label>
                    <Input value={entityProfile.name} onChange={(e) => setEntityProfile(p => ({ ...p, name: e.target.value }))} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">NIF</Label>
                    <Input value={entityProfile.nif} onChange={(e) => setEntityProfile(p => ({ ...p, nif: e.target.value }))} className="h-8 text-xs" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Endereço</Label>
                  <Input value={entityProfile.address} onChange={(e) => setEntityProfile(p => ({ ...p, address: e.target.value }))} className="h-8 text-xs" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Telefone</Label>
                    <Input value={entityProfile.phone} onChange={(e) => setEntityProfile(p => ({ ...p, phone: e.target.value }))} className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Email Institucional</Label>
                    <Input value={entityProfile.email} onChange={(e) => setEntityProfile(p => ({ ...p, email: e.target.value }))} className="h-8 text-xs" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Descrição Institucional</Label>
                  <textarea
                    rows={2}
                    value={entityProfile.description}
                    onChange={(e) => setEntityProfile(p => ({ ...p, description: e.target.value }))}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs flex items-center gap-1"><Facebook className="h-3 w-3" /> Facebook</Label>
                    <Input value={entityProfile.facebook} onChange={(e) => setEntityProfile(p => ({ ...p, facebook: e.target.value }))} placeholder="https://facebook.com/..." className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs flex items-center gap-1"><Linkedin className="h-3 w-3" /> LinkedIn</Label>
                    <Input value={entityProfile.linkedin} onChange={(e) => setEntityProfile(p => ({ ...p, linkedin: e.target.value }))} placeholder="https://linkedin.com/..." className="h-8 text-xs" />
                  </div>
                </div>
                <Button size="sm" className="text-xs h-8 w-full" onClick={() => handleSave("perfil")}>
                  <Save className="h-3 w-3 mr-1" /> {savedFeedback === "perfil" ? "✓ Guardado!" : "Guardar Perfil"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Customization */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-warning" />
                Customização de Fluxos e Campos
              </CardTitle>
              <CardDescription className="text-xs">Terminologia personalizada e campos adicionais</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Termo para "Contentor"</Label>
                  <Input value={customTerms.contentor} onChange={(e) => setCustomTerms(p => ({ ...p, contentor: e.target.value }))} className="h-8 text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Termo para "Rota de Recolha"</Label>
                  <Input value={customTerms.rota} onChange={(e) => setCustomTerms(p => ({ ...p, rota: e.target.value }))} className="h-8 text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Termo para "Equipa de Campo"</Label>
                  <Input value={customTerms.equipa} onChange={(e) => setCustomTerms(p => ({ ...p, equipa: e.target.value }))} className="h-8 text-xs" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
                <div>
                  <p className="text-xs font-medium text-foreground">Campos Personalizados</p>
                  <p className="text-[10px] text-muted-foreground">Adicionar campos extras a entidades e ativos</p>
                </div>
                <Button variant="outline" size="sm" className="text-xs h-8">
                  <Plus className="h-3 w-3 mr-1" /> Adicionar Campo
                </Button>
              </div>
              <Button size="sm" className="text-xs h-8 w-full mt-4" onClick={() => handleSave("termos")}>
                <Save className="h-3 w-3 mr-1" /> {savedFeedback === "termos" ? "✓ Guardado!" : "Guardar Customização"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ═══ TAB 2: Gestão de Acesso ═══ */}
        <TabsContent value="access" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Credenciais de Primeiro Acesso</h2>
              <p className="text-[11px] text-muted-foreground">Gerar e monitorizar credenciais de utilizadores</p>
            </div>
            <Dialog open={newCredOpen} onOpenChange={setNewCredOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="text-xs h-8">
                  <Plus className="h-3 w-3 mr-1" /> Nova Credencial
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-sm">Gerar Credencial de Acesso</DialogTitle>
                  <DialogDescription className="text-xs">
                    Criar credenciais de primeiro acesso para novo utilizador
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Nome Completo</Label>
                    <Input placeholder="Nome do utilizador" className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Email</Label>
                    <Input type="email" placeholder="email@empresa.ao" className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Perfil / Role</Label>
                    <Select defaultValue="admin">
                      <SelectTrigger className="h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="super_admin" className="text-xs">Super Admin</SelectItem>
                        <SelectItem value="admin" className="text-xs">Admin</SelectItem>
                        <SelectItem value="gestor" className="text-xs">Gestor de Operações</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
                    <div>
                      <Label className="text-xs">Forçar alteração no primeiro login</Label>
                      <p className="text-[10px] text-muted-foreground">Recomendado - regra A-08</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Senha Temporária Gerada</Label>
                    <div className="flex gap-2">
                      <Input readOnly value="Tmp$3nsuRb#2025" className="h-9 text-xs font-mono flex-1" />
                      <Button variant="outline" size="sm" className="h-9 px-3">
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
                <DialogFooter className="gap-2">
                  <Button variant="outline" size="sm" className="text-xs" onClick={() => setNewCredOpen(false)}>
                    Cancelar
                  </Button>
                  <Button size="sm" className="text-xs gap-1">
                    <Send className="h-3 w-3" /> Enviar Credenciais
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Credentials Table */}
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-warning" />
                Monitorização de Ativação
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="text-left px-4 py-2.5 font-medium">Utilizador</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Role</th>
                      <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden md:table-cell">Criado</th>
                      <th className="text-left px-4 py-2.5 font-medium hidden lg:table-cell">Último Login</th>
                      <th className="text-center px-4 py-2.5 font-medium">Acções</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockCredentials.map((cred) => (
                      <tr key={cred.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2.5">
                          <p className="font-medium text-foreground">{cred.name}</p>
                          <p className="text-[10px] text-muted-foreground">{cred.email}</p>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">{cred.role}</td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${credStatusConfig[cred.status]?.className}`}>
                            {credStatusConfig[cred.status]?.label}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">{cred.created}</td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden lg:table-cell">{cred.lastLogin}</td>
                        <td className="px-4 py-2.5 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Reenviar">
                              <RefreshCw className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-destructive hover:text-destructive" title="Revogar">
                              <Ban className="h-3 w-3" />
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

        {/* ═══ TAB 3: Parâmetros do Sistema ═══ */}
        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-xs">MFA obrigatório para Super Admin</Label>
                    <p className="text-[10px] text-muted-foreground">Regra A-07</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-xs">Bloqueio após 5 tentativas</Label>
                    <p className="text-[10px] text-muted-foreground">30 minutos - regra A-09</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Timeout de sessão (horas)</Label>
                  <Input type="number" defaultValue={8} className="h-9 text-xs" />
                  <p className="text-[10px] text-muted-foreground">Regra A-10: padrão 8h</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Política de senha mínima</Label>
                  <Select defaultValue="strong">
                    <SelectTrigger className="h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic" className="text-xs">Básica (8 chars)</SelectItem>
                      <SelectItem value="strong" className="text-xs">Forte (12 chars + especial)</SelectItem>
                      <SelectItem value="enterprise" className="text-xs">Empresarial (16 chars + MFA)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Lock className="h-4 w-4 text-warning" />
                  Dados e Retenção
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs">Latência máxima de sensores (s)</Label>
                  <Input type="number" defaultValue={30} className="h-9 text-xs" />
                  <p className="text-[10px] text-muted-foreground">Regra S-06: máx 30s</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Limiar de alerta crítico (%)</Label>
                  <Input type="number" defaultValue={90} className="h-9 text-xs" />
                  <p className="text-[10px] text-muted-foreground">Regra S-07</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-xs">Retenção pós-cancelamento</Label>
                    <p className="text-[10px] text-muted-foreground">90 dias - regra T-04</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Regras de negócio - limites de transação</Label>
                  <Input type="number" defaultValue={500000} className="h-9 text-xs" />
                  <p className="text-[10px] text-muted-foreground">Limite máximo por operação (AOA)</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-end">
            <Button size="sm" className="text-xs h-8">
              <Save className="h-3 w-3 mr-1" /> Guardar Parâmetros
            </Button>
          </div>
        </TabsContent>

        {/* ═══ TAB 4: Integrações ═══ */}
        <TabsContent value="integrations" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Integration Dashboard */}
            <Card className="border-border/50 md:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <Plug className="h-4 w-4 text-info" />
                  Dashboard de Integrações
                </CardTitle>
                <CardDescription className="text-xs">Estado das conexões com sistemas externos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {mockIntegrations.map((int) => {
                    const cfg = integrationStatusConfig[int.status];
                    const StatusIcon = cfg.icon;
                    return (
                      <div key={int.name} className="p-3 rounded-lg border border-border/50 bg-muted/20 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <int.icon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs font-medium text-foreground">{int.name}</span>
                          </div>
                          <StatusIcon className={`h-3.5 w-3.5 ${cfg.className}`} />
                        </div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className={`font-medium ${cfg.className}`}>{cfg.label}</span>
                          <span className="text-muted-foreground">Sync: {int.lastSync}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* API Keys */}
            <Card className="border-border/50 md:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-warning" />
                  Configuração de APIs
                </CardTitle>
                <CardDescription className="text-xs">Chaves e endpoints para integrações personalizadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Label className="text-xs">API Key da Plataforma</Label>
                  <div className="flex gap-2">
                    <Input
                      readOnly
                      type={showApiKey ? "text" : "password"}
                      value="sk_live_sensurb_a1b2c3d4e5f6g7h8i9j0"
                      className="h-9 text-xs font-mono flex-1"
                    />
                    <Button variant="outline" size="sm" className="h-9" onClick={() => setShowApiKey(!showApiKey)}>
                      {showApiKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </Button>
                    <Button variant="outline" size="sm" className="h-9">
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Webhook URL</Label>
                    <Input defaultValue="https://api.sensurb.ao/webhooks" className="h-8 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Callback URL</Label>
                    <Input defaultValue="https://api.sensurb.ao/callbacks" className="h-8 text-xs" />
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-warning/5 border border-warning/20">
                  <AlertCircle className="h-4 w-4 text-warning shrink-0" />
                  <p className="text-[10px] text-muted-foreground">
                    As chaves de API são sensíveis. Nunca as partilhe em canais inseguros.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ═══ TAB 5: Notificações ═══ */}
        <TabsContent value="notifications" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <BellRing className="h-4 w-4 text-primary" />
                Centro de Notificações
              </CardTitle>
              <CardDescription className="text-xs">Gerir tipos de alertas e canais de notificação</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="text-left px-4 py-2.5 font-medium">Tipo de Alerta</th>
                      <th className="text-center px-4 py-2.5 font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <Mail className="h-3 w-3" /> Email
                        </div>
                      </th>
                      <th className="text-center px-4 py-2.5 font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <Smartphone className="h-3 w-3" /> SMS
                        </div>
                      </th>
                      <th className="text-center px-4 py-2.5 font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <MessageSquare className="h-3 w-3" /> Push
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockNotificationTypes.map((notif) => (
                      <tr key={notif.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 font-medium text-foreground">{notif.type}</td>
                        <td className="px-4 py-3 text-center">
                          <Switch defaultChecked={notif.email} />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <Switch defaultChecked={notif.sms} />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <Switch defaultChecked={notif.push} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold">Destinatários Padrão</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Email de Alertas Críticos</Label>
                  <Input defaultValue="alertas@sensurb.ao" className="h-8 text-xs" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Número SMS Emergência</Label>
                  <Input defaultValue="+244 923 000 000" className="h-8 text-xs" />
                </div>
              </div>
              <Button size="sm" className="text-xs h-8">
                <Save className="h-3 w-3 mr-1" /> Guardar Notificações
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
