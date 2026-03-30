import { Settings, User, Bell, Shield, Building2 } from "lucide-react";

const sections = [
  { title: "Perfil", description: "Gerir dados pessoais e credenciais de acesso", icon: User },
  { title: "Empresa", description: "Informações da empresa, logótipo e dados fiscais", icon: Building2 },
  { title: "Notificações", description: "Configurar alertas e preferências de notificação", icon: Bell },
  { title: "Segurança", description: "Palavras-passe, autenticação e permissões", icon: Shield },
  { title: "Sistema", description: "Configurações gerais, idioma e integrações", icon: Settings },
];

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-foreground">Configurações</h1>

      <div className="space-y-2">
        {sections.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="border border-border rounded-md bg-card p-4 hover:bg-muted/30 transition-colors cursor-pointer flex items-center gap-3">
              <div className="p-2 rounded-md bg-primary/10 shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{s.title}</div>
                <div className="text-xs text-muted-foreground">{s.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
