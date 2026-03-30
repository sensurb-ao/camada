import { useState } from "react";
import {
  CreditCard,
  Check,
  Building2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  maxUsers: number;
  maxSensors: number;
  retention: string;
  tenantsCount: number;
}

const plans: Plan[] = [
  {
    id: "base",
    name: "Base",
    price: "150.000 Kz/mês",
    features: [
      "Até 10 utilizadores",
      "Até 50 sensores",
      "Dashboard básica",
      "Alertas por email",
      "Retenção de 12 meses",
    ],
    maxUsers: 10,
    maxSensors: 50,
    retention: "12 meses",
    tenantsCount: 3,
  },
  {
    id: "profissional",
    name: "Profissional",
    price: "350.000 Kz/mês",
    features: [
      "Até 25 utilizadores",
      "Até 200 sensores",
      "Dashboard avançada",
      "Alertas em tempo real",
      "Relatórios personalizados",
      "Retenção de 24 meses",
    ],
    maxUsers: 25,
    maxSensors: 200,
    retention: "24 meses",
    tenantsCount: 4,
  },
  {
    id: "empresarial",
    name: "Empresarial",
    price: "750.000 Kz/mês",
    features: [
      "Utilizadores ilimitados",
      "Sensores ilimitados",
      "Dashboard completa + IA",
      "Alertas multicanal",
      "Relatórios + exportação",
      "API de integração",
      "Suporte prioritário",
      "Retenção de 5 anos",
    ],
    maxUsers: -1,
    maxSensors: -1,
    retention: "5 anos",
    tenantsCount: 5,
  },
];

export default function PlansPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground">Planos e Contratos</h1>
        <p className="text-xs text-muted-foreground">
          Configuração dos planos disponíveis para tenants
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`border-border/50 relative ${
              plan.id === "empresarial" ? "ring-2 ring-info/30" : ""
            }`}
          >
            {plan.id === "empresarial" && (
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-info text-info-foreground text-[10px] font-semibold rounded-full">
                Mais Popular
              </div>
            )}
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-foreground">{plan.name}</CardTitle>
              <p className="text-xl font-bold text-foreground mt-1">{plan.price}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-xs text-foreground">
                    <Check className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" />
                <span>{plan.tenantsCount} tenants neste plano</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
