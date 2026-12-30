import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, MonitorDot, Shield } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import type { UserRole } from "@/types/auth";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";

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
    <AuthSplitLayout
      eyebrow="Portal Sensurb"
      title="Selecionar perfil"
      subtitle="Escolha o seu perfil para aceder à plataforma de gestão operacional."
    >
      <div className="grid gap-3">
        {profiles.map((profile) => (
          <button
            key={profile.id}
            type="button"
            onClick={() => handleSelect(profile.id)}
            className="w-full text-left flex items-center gap-4 p-4 rounded-2xl border border-border/80 bg-muted/40 hover:bg-card hover:border-success/50 hover:shadow-md hover:shadow-primary/5 transition-all duration-200 group"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-card border border-border/60 group-hover:bg-success/10 group-hover:border-success/30 transition-colors">
              <profile.icon className="h-5 w-5 text-primary group-hover:text-success transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">{profile.label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                {profile.description}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground/60 group-hover:text-success group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        ))}
      </div>
    </AuthSplitLayout>
  );
};

export default SelecionarPerfil;
