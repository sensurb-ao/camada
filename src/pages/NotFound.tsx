import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-sm w-full text-center space-y-5">
        <div className="flex justify-center">
          <img src="/logo.png" alt="Sensurb" className="h-12 w-12 object-contain" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-success">
            Erro 404
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Página não encontrada
          </h1>
          <p className="text-sm text-muted-foreground">
            O endereço solicitado não existe ou foi movido.
          </p>
        </div>
        <Button asChild className="rounded-xl h-11 px-6 gap-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao início
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
