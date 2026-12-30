import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AtSign, Eye, EyeOff, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { role, login } = useAuth();

  const eyebrow =
    role === "super_admin"
      ? "Acesso restrito"
      : role === "employee"
        ? "Painel operacional"
        : "Acesso empresarial";

  const title =
    role === "super_admin"
      ? "Administração da plataforma"
      : role === "employee"
        ? "Acesso do funcionário"
        : "Iniciar sessão";

  const subtitle =
    role === "super_admin"
      ? "Área privada para provisionamento de organizações. A gestão operacional acontece dentro de cada empresa."
      : role === "employee"
        ? "Acompanhe sensores, rotas e alertas de recolha em tempo real."
        : "Aceda à sua conta para gerir equipas, rotas e operações.";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    if (!role) {
      toast({ title: "Selecione um perfil primeiro", variant: "destructive" });
      navigate("/");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(email, password);
      setLoading(false);
      navigate(
        role === "super_admin"
          ? "/super-admin"
          : role === "employee"
            ? "/monitoramento"
            : "/dashboard",
      );
    }, 800);
  };

  return (
    <AuthSplitLayout eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-medium text-foreground/80">
            Email
          </Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="admin@sensurb.ao"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl border-transparent bg-muted/75 px-4 pr-11 text-sm placeholder:text-muted-foreground/70 focus-visible:bg-card focus-visible:border-ring/50 focus-visible:ring-ring/20"
            />
            <AtSign className="h-4 w-4 text-muted-foreground/70 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-xs font-medium text-foreground/80">
            Palavra-passe
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl border-transparent bg-muted/75 px-4 pr-11 text-sm placeholder:text-muted-foreground/70 focus-visible:bg-card focus-visible:border-ring/50 focus-visible:ring-ring/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full h-12 rounded-xl gap-2 text-sm font-semibold shadow-sm hover:shadow-md mt-2"
          disabled={loading}
        >
          {loading ? (
            <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            <LogIn className="h-4 w-4" />
          )}
          {loading ? "A entrar..." : "Entrar"}
        </Button>
      </form>

      <div className="text-center space-y-2 pt-1">
        <p className="text-xs text-muted-foreground">
          Esqueceu a palavra-passe?{" "}
          <span className="font-semibold text-foreground cursor-pointer hover:underline">
            Recuperar acesso
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          Acesso limitado a utilizadores autorizados.{" "}
          <Link to="/" className="font-semibold text-foreground hover:underline">
            Voltar ao portal principal
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
};

export default Login;
