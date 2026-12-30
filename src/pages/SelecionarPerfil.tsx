import { useNavigate } from "react-router-dom";
import { Shield, Building2, MonitorDot } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import type { UserRole } from "@/types/auth";

const profiles: { id: UserRole; label: string; description: string; icon: typeof Shield }[] = [
  {
    id: "admin",
    label: "Admin Empresa",
    description: "Gerir a operação da empresa e emitir credenciais para colaboradores",
    icon: Building2,
  },
  {
    id: "employee",
    label: "Funcionário",
    description: "Monitorizar sensores, alertas e o fluxo operacional em tempo real",
    icon: MonitorDot,
  },
];

const SelecionarPerfil = () => {
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const handleSelect = (role: UserRole) => {
    setRole(role);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-success/5 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg shadow-primary/5 border border-border/50">
            <img src="/logo.png" alt="Sensurb" className="h-full w-full object-contain" />
          </div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Sensurb</h1>
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-lg font-semibold text-foreground">Selecionar Perfil</h2>
          <p className="text-xs text-muted-foreground">Como pretende aceder à plataforma?</p>
        </div>

        <div className="grid gap-3">
          {profiles.map((profile) => (
            <Card
              key={profile.id}
              onClick={() => handleSelect(profile.id)}
              className="cursor-pointer border-border/50 shadow-md hover:shadow-lg hover:border-success/40 transition-all duration-200 group"
            >
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted group-hover:bg-success/10 transition-colors">
                  <profile.icon className="h-6 w-6 text-muted-foreground group-hover:text-success transition-colors" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{profile.label}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{profile.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-[10px] text-muted-foreground/60">
          © 2026 Sensurb · Angola
        </p>
      </div>
    </div>
  );
};

export default SelecionarPerfil;
