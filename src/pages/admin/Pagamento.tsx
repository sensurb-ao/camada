import { CreditCard, CheckCircle2, Clock, AlertTriangle, FileText, ArrowUpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const currentPlan = {
  name: "Plano Profissional",
  price: "149.900 Kz",
  period: "/mês",
  status: "activo",
  renewDate: "05/05/2026",
  daysLeft: 30,
  sensores: { used: 12, limit: 50 },
  usuarios: { used: 8, limit: 20 },
  rotas: { used: 8, limit: 30 },
};

const invoices = [
  { id: "FAT-2026-04", date: "05/04/2026", amount: "149.900 Kz", status: "pago" },
  { id: "FAT-2026-03", date: "05/03/2026", amount: "149.900 Kz", status: "pago" },
  { id: "FAT-2026-02", date: "05/02/2026", amount: "149.900 Kz", status: "pago" },
  { id: "FAT-2026-01", date: "05/01/2026", amount: "99.900 Kz", status: "pago" },
  { id: "FAT-2025-12", date: "05/12/2025", amount: "99.900 Kz", status: "pago" },
];

const plans = [
  { name: "Básico", price: "49.900 Kz", sensores: 10, usuarios: 5, rotas: 10, current: false },
  { name: "Starter", price: "99.900 Kz", sensores: 25, usuarios: 10, rotas: 15, current: false },
  { name: "Profissional", price: "149.900 Kz", sensores: 50, usuarios: 20, rotas: 30, current: true },
  { name: "Enterprise", price: "299.900 Kz", sensores: 200, usuarios: 50, rotas: 100, current: false },
];

export default function PagamentoPage() {
  const { toast } = useToast();

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-foreground">Plano & Pagamento</h1>
        <p className="text-xs text-muted-foreground">Gerir o plano de subscrição e histórico de pagamentos.</p>
      </div>

      {/* Current Plan */}
      <Card className="border-border/50 border-l-4 border-l-success">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-success/10">
                <CreditCard className="h-5 w-5 text-success" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-foreground">{currentPlan.name}</h2>
                  <Badge variant="default" className="text-[10px]">Activo</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  <span className="text-lg font-bold text-foreground">{currentPlan.price}</span>{currentPlan.period}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => toast({ title: "Redireccionando para renovação..." })}>
                <ArrowUpCircle className="h-3.5 w-3.5 mr-1" />Renovar
              </Button>
              <Button size="sm" onClick={() => toast({ title: "Funcionalidade disponível com integração de pagamento" })}>
                Upgrade
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "Sensores", used: currentPlan.sensores.used, limit: currentPlan.sensores.limit },
              { label: "Utilizadores", used: currentPlan.usuarios.used, limit: currentPlan.usuarios.limit },
              { label: "Rotas", used: currentPlan.rotas.used, limit: currentPlan.rotas.limit },
            ].map(u => (
              <div key={u.label} className="border border-border rounded-md p-3">
                <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                  <span>{u.label}</span>
                  <span>{u.used}/{u.limit}</span>
                </div>
                <Progress value={(u.used / u.limit) * 100} className="h-1.5" />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-3 text-[11px] text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span>Renovação automática em {currentPlan.renewDate} ({currentPlan.daysLeft} dias restantes)</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Plans Comparison */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Planos Disponíveis</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            {plans.map(p => (
              <div key={p.name} className={`border rounded-md p-3 transition-colors ${p.current ? "border-success bg-success/5" : "border-border hover:bg-muted/20"}`}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-sm font-semibold text-foreground">{p.name}</span>
                    {p.current && <Badge variant="default" className="ml-2 text-[9px]">Actual</Badge>}
                  </div>
                  <span className="text-sm font-bold text-foreground">{p.price}<span className="text-[10px] text-muted-foreground font-normal">/mês</span></span>
                </div>
                <div className="flex gap-3 text-[10px] text-muted-foreground">
                  <span>{p.sensores} sensores</span>
                  <span>{p.usuarios} utilizadores</span>
                  <span>{p.rotas} rotas</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Invoice History */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Histórico de Faturas
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="border border-border rounded-md divide-y divide-border">
              {invoices.map(inv => (
                <div key={inv.id} className="flex items-center justify-between px-3 py-2.5 hover:bg-muted/20 transition-colors">
                  <div>
                    <span className="text-xs font-medium text-foreground">{inv.id}</span>
                    <span className="text-[10px] text-muted-foreground ml-2">{inv.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground">{inv.amount}</span>
                    <Badge variant="default" className="text-[9px] gap-1">
                      <CheckCircle2 className="h-3 w-3" />{inv.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
