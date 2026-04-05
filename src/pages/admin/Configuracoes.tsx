import { useState } from "react";
import { Settings, User, Bell, Shield, Building2, Globe, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function ConfiguracoesPage() {
  const { toast } = useToast();
  const [profile, setProfile] = useState({ name: "Admin Sensurb", email: "admin@sensurb.ao", phone: "+244 923 456 789" });
  const [company, setCompany] = useState({ name: "EcoLuanda Resíduos, Lda.", nif: "5417892345", address: "Rua Major Kanhangulo, 45, Luanda", sector: "Gestão de Resíduos Sólidos" });
  const [notifications, setNotifications] = useState({ email: true, push: true, sms: false, criticalAlerts: true, dailyReport: true, weeklyReport: false });
  const [security, setSecurity] = useState({ twoFactor: false, sessionTimeout: "30" });
  const [system, setSystem] = useState({ language: "pt-AO", timezone: "Africa/Luanda", theme: "dark", units: "metric" });

  const handleSave = (section: string) => { toast({ title: `Configurações de ${section} guardadas com sucesso` }); };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-foreground">Configurações</h1>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
          <TabsTrigger value="profile" className="text-xs gap-1.5"><User className="h-3 w-3" />Perfil</TabsTrigger>
          <TabsTrigger value="company" className="text-xs gap-1.5"><Building2 className="h-3 w-3" />Empresa</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs gap-1.5"><Bell className="h-3 w-3" />Notificações</TabsTrigger>
          <TabsTrigger value="security" className="text-xs gap-1.5"><Shield className="h-3 w-3" />Segurança</TabsTrigger>
          <TabsTrigger value="system" className="text-xs gap-1.5"><Settings className="h-3 w-3" />Sistema</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-border/50">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Dados do Perfil</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2"><Label>Nome Completo</Label><Input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Email</Label><Input type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Telefone</Label><Input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} /></div>
              <Button size="sm" className="gap-1.5" onClick={() => handleSave("perfil")}><Save className="h-3.5 w-3.5" />Guardar</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company">
          <Card className="border-border/50">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Dados da Empresa</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2"><Label>Nome da Empresa</Label><Input value={company.name} onChange={e => setCompany(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>NIF</Label><Input value={company.nif} onChange={e => setCompany(p => ({ ...p, nif: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Endereço</Label><Input value={company.address} onChange={e => setCompany(p => ({ ...p, address: e.target.value }))} /></div>
              <div className="grid gap-2"><Label>Sector</Label><Input value={company.sector} onChange={e => setCompany(p => ({ ...p, sector: e.target.value }))} /></div>
              <Button size="sm" className="gap-1.5" onClick={() => handleSave("empresa")}><Save className="h-3.5 w-3.5" />Guardar</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="border-border/50">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Preferências de Notificação</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { key: "email" as const, label: "Notificações por Email", desc: "Receber alertas no email registado" },
                { key: "push" as const, label: "Notificações Push", desc: "Alertas no navegador em tempo real" },
                { key: "sms" as const, label: "Notificações SMS", desc: "Alertas por mensagem de texto" },
                { key: "criticalAlerts" as const, label: "Alertas Críticos", desc: "Notificar imediatamente quando sensores atingem nível crítico" },
                { key: "dailyReport" as const, label: "Relatório Diário", desc: "Resumo diário de operações por email" },
                { key: "weeklyReport" as const, label: "Relatório Semanal", desc: "Análise semanal de performance" },
              ].map(n => (
                <div key={n.key} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-xs font-medium text-foreground">{n.label}</p>
                    <p className="text-[10px] text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch checked={notifications[n.key]} onCheckedChange={v => setNotifications(p => ({ ...p, [n.key]: v }))} />
                </div>
              ))}
              <Button size="sm" className="gap-1.5" onClick={() => handleSave("notificações")}><Save className="h-3.5 w-3.5" />Guardar</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-border/50">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Segurança</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-foreground">Autenticação de Dois Factores</p>
                  <p className="text-[10px] text-muted-foreground">Adicionar uma camada extra de segurança</p>
                </div>
                <Switch checked={security.twoFactor} onCheckedChange={v => setSecurity(p => ({ ...p, twoFactor: v }))} />
              </div>
              <div className="grid gap-2">
                <Label>Tempo de Sessão (minutos)</Label>
                <Select value={security.sessionTimeout} onValueChange={v => setSecurity(p => ({ ...p, sessionTimeout: v }))}>
                  <SelectTrigger className="text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutos</SelectItem>
                    <SelectItem value="30">30 minutos</SelectItem>
                    <SelectItem value="60">1 hora</SelectItem>
                    <SelectItem value="120">2 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Alterar Palavra-Passe</Label>
                <Input type="password" placeholder="Nova palavra-passe" />
                <Input type="password" placeholder="Confirmar palavra-passe" />
              </div>
              <Button size="sm" className="gap-1.5" onClick={() => handleSave("segurança")}><Save className="h-3.5 w-3.5" />Guardar</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card className="border-border/50">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Sistema</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label>Idioma</Label>
                <Select value={system.language} onValueChange={v => setSystem(p => ({ ...p, language: v }))}>
                  <SelectTrigger className="text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt-AO">Português (Angola)</SelectItem>
                    <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Fuso Horário</Label>
                <Select value={system.timezone} onValueChange={v => setSystem(p => ({ ...p, timezone: v }))}>
                  <SelectTrigger className="text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Africa/Luanda">Africa/Luanda (WAT)</SelectItem>
                    <SelectItem value="Europe/Lisbon">Europe/Lisbon (WET)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Unidades de Medida</Label>
                <Select value={system.units} onValueChange={v => setSystem(p => ({ ...p, units: v }))}>
                  <SelectTrigger className="text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metric">Métrico (kg, km)</SelectItem>
                    <SelectItem value="imperial">Imperial (lb, mi)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button size="sm" className="gap-1.5" onClick={() => handleSave("sistema")}><Save className="h-3.5 w-3.5" />Guardar</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
