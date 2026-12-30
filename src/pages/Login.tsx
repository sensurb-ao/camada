import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { role, login } = useAuth();

  const roleLabel =
    role === "super_admin"
      ? "Acesso Super Admin"
      : role === "employee"
        ? "Acesso Funcionário"
        : "Acesso Admin Empresa";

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-success/5 p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg shadow-primary/5 border border-border/50">
            <img src="/logo.png" alt="Sensurb" className="h-full w-full object-contain" />
          </div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Sensurb</h1>
          <p className="text-xs text-muted-foreground">{roleLabel}</p>
        </div>

        <Card className="border-border/50 shadow-xl shadow-primary/5">
          <CardContent className="pt-6 space-y-5">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-semibold text-foreground">Iniciar Sessão</h2>
              <p className="text-xs text-muted-foreground">Aceda à sua conta para continuar</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs text-muted-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="exemplo@empresa.ao"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs text-muted-foreground">Palavra-passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full h-10 gap-2" disabled={loading}>
                {loading ? (
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {loading ? "A entrar..." : "Entrar"}
              </Button>
            </form>

            <p className="text-center text-[11px] text-muted-foreground">
              Esqueceu a palavra-passe?{" "}
              <span className="text-info cursor-pointer hover:underline">Recuperar acesso</span>
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-[10px] text-muted-foreground/60">
          © 2026 Sensurb · Angola
        </p>
      </div>
    </div>
  );
};

export default Login;
