import { useState } from "react";
import {
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  DialogFooter,
} from "@/components/ui/dialog";

const billingStats = [
  { label: "Receita Mensal", value: "4.850.000 AOA", change: "+12%", trend: "up" as const, icon: TrendingUp, color: "text-success", bg: "bg-success/10" },
  { label: "Planos Activos", value: "10", change: "+1 este mês", trend: "up" as const, icon: CreditCard, color: "text-info", bg: "bg-info/10" },
  { label: "Pagamentos Pendentes", value: "3", change: "2 vencidos", trend: "down" as const, icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  { label: "Contratos Cancelados", value: "2", change: "este trimestre", trend: "down" as const, icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
];

const tenantBilling = [
  { id: "b1", tenant: "LuandaLimpa, Lda.", plan: "Empresarial", amount: "750.000 AOA", status: "pago", dueDate: "2025-04-01", lastPayment: "2025-03-28" },
  { id: "b2", tenant: "EcoRecolha Angola", plan: "Profissional", amount: "450.000 AOA", status: "pago", dueDate: "2025-04-05", lastPayment: "2025-03-30" },
  { id: "b3", tenant: "CleanCity Benguela", plan: "Base", amount: "200.000 AOA", status: "pendente", dueDate: "2025-04-01", lastPayment: "—" },
  { id: "b4", tenant: "VerdeAngola, SA", plan: "Profissional", amount: "450.000 AOA", status: "vencido", dueDate: "2025-03-15", lastPayment: "2025-02-15" },
  { id: "b5", tenant: "WasteControl Lobito", plan: "Empresarial", amount: "750.000 AOA", status: "pago", dueDate: "2025-04-10", lastPayment: "2025-03-25" },
  { id: "b6", tenant: "RecolhaPro Cabinda", plan: "Base", amount: "200.000 AOA", status: "vencido", dueDate: "2025-03-20", lastPayment: "2025-01-20" },
];

const statusConfig: Record<string, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  pago: { label: "Pago", className: "bg-success/15 text-success", icon: CheckCircle2 },
  pendente: { label: "Pendente", className: "bg-warning/15 text-warning", icon: Clock },
  vencido: { label: "Vencido", className: "bg-destructive/15 text-destructive", icon: AlertCircle },
};

export default function BillingPage() {
  const [selectedTenant, setSelectedTenant] = useState<typeof tenantBilling[0] | null>(null);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-lg font-bold text-foreground">Cobrança</h1>
          <p className="text-xs text-muted-foreground">
            Gestão de planos, pagamentos e facturação dos tenants
          </p>
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-36 h-8 text-xs">
            <SelectValue placeholder="Filtrar estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" className="text-xs">Todos</SelectItem>
            <SelectItem value="pago" className="text-xs">Pagos</SelectItem>
            <SelectItem value="pendente" className="text-xs">Pendentes</SelectItem>
            <SelectItem value="vencido" className="text-xs">Vencidos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {billingStats.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className={`flex items-center gap-0.5 text-[10px] font-medium ${stat.trend === "up" ? "text-success" : "text-destructive"}`}>
                  {stat.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Billing Table */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Receipt className="h-4 w-4 text-primary" />
            Facturação por Tenant
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left px-4 py-2.5 font-medium">Empresa</th>
                  <th className="text-left px-4 py-2.5 font-medium hidden sm:table-cell">Plano</th>
                  <th className="text-right px-4 py-2.5 font-medium hidden md:table-cell">Valor Mensal</th>
                  <th className="text-center px-4 py-2.5 font-medium">Estado</th>
                  <th className="text-left px-4 py-2.5 font-medium hidden lg:table-cell">Vencimento</th>
                  <th className="text-center px-4 py-2.5 font-medium">Acções</th>
                </tr>
              </thead>
              <tbody>
                {tenantBilling.map((bill) => {
                  const cfg = statusConfig[bill.status];
                  const StatusIcon = cfg.icon;
                  return (
                    <tr key={bill.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-2.5 font-medium text-foreground">{bill.tenant}</td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">
                        <Badge variant="outline" className="text-[10px] font-normal">{bill.plan}</Badge>
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-foreground hidden md:table-cell">{bill.amount}</td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${cfg.className}`}>
                          <StatusIcon className="h-3 w-3" />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden lg:table-cell">{bill.dueDate}</td>
                      <td className="px-4 py-2.5 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs gap-1"
                          onClick={() => setSelectedTenant(bill)}
                        >
                          <Eye className="h-3 w-3" /> Detalhes
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={!!selectedTenant} onOpenChange={() => setSelectedTenant(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm">{selectedTenant?.tenant}</DialogTitle>
            <DialogDescription className="text-xs">Detalhes de facturação e plano</DialogDescription>
          </DialogHeader>
          {selectedTenant && (
            <div className="space-y-3 py-2">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-muted-foreground">Plano Actual</p>
                  <p className="font-medium text-foreground">{selectedTenant.plan}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Valor Mensal</p>
                  <p className="font-medium text-foreground">{selectedTenant.amount}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Estado</p>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[selectedTenant.status]?.className}`}>
                    {statusConfig[selectedTenant.status]?.label}
                  </span>
                </div>
                <div>
                  <p className="text-muted-foreground">Último Pagamento</p>
                  <p className="font-medium text-foreground">{selectedTenant.lastPayment}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs font-medium text-foreground mb-2">Alterar Plano</p>
                <Select defaultValue={selectedTenant.plan.toLowerCase()}>
                  <SelectTrigger className="h-9 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="base" className="text-xs">Base — 200.000 AOA</SelectItem>
                    <SelectItem value="profissional" className="text-xs">Profissional — 450.000 AOA</SelectItem>
                    <SelectItem value="empresarial" className="text-xs">Empresarial — 750.000 AOA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" className="text-xs" onClick={() => setSelectedTenant(null)}>
              Fechar
            </Button>
            <Button size="sm" className="text-xs">Actualizar Plano</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
