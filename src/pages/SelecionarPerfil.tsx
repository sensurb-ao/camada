import { useNavigate } from "react-router-dom";
import { Building2, HardHat, Recycle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const profiles = [
  {
    id: "empresa",
    label: "Empresa",
    description: "Gerir operações, equipas e contentores da empresa",
    icon: Building2,
    route: "/login",
  },
  {
    id: "funcionario",
    label: "Funcionário",
    description: "Acompanhar rotas, recolhas e tarefas atribuídas",
    icon: HardHat,
    route: "/login",
  },
];

const SelecionarPerfil = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-success/5 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success shadow-lg shadow-success/25">
            <Recycle className="h-6 w-6 text-success-foreground" />
          </div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Sensurb</h1>
        </div>

        {/* Selection */}
        <div className="text-center space-y-1">
          <h2 className="text-lg font-semibold text-foreground">Selecionar Perfil</h2>
          <p className="text-xs text-muted-foreground">Como pretende aceder à plataforma?</p>
        </div>

        <div className="grid gap-3">
          {profiles.map((profile) => (
            <Card
              key={profile.id}
              onClick={() => navigate(profile.route)}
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
