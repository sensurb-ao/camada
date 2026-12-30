import { useState } from "react";
import {
  CreditCard,
  Check,
  Building2,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  maxUsers: number;
  maxSensors: number;
  retention: string;
  tenantsCount: number;
  popular?: boolean;
}

const initialPlans: Plan[] = [
  {
    id: "base",
    name: "Base",
    price: "150.000 Kz/mês",
    features: ["Até 10 utilizadores", "Até 50 sensores", "Dashboard básica", "Alertas por email", "Retenção de 12 meses"],
    maxUsers: 10,
    maxSensors: 50,
    retention: "12 meses",
    tenantsCount: 3,
  },
  {
    id: "profissional",
    name: "Profissional",
    price: "350.000 Kz/mês",
    features: ["Até 25 utilizadores", "Até 200 sensores", "Dashboard avançada", "Alertas em tempo real", "Relatórios personalizados", "Retenção de 24 meses"],
    maxUsers: 25,
    maxSensors: 200,
    retention: "24 meses",
    tenantsCount: 4,
  },
  {
    id: "empresarial",
    name: "Empresarial",
    price: "750.000 Kz/mês",
    features: ["Utilizadores ilimitados", "Sensores ilimitados", "Dashboard completa + IA", "Alertas multicanal", "Relatórios + exportação", "API de integração", "Suporte prioritário", "Retenção de 5 anos"],
    maxUsers: -1,
    maxSensors: -1,
    retention: "5 anos",
    tenantsCount: 5,
    popular: true,
  },
];

const emptyPlan: Omit<Plan, "id"> = {
  name: "",
  price: "",
  features: [""],
  maxUsers: 10,
  maxSensors: 50,
  retention: "12 meses",
  tenantsCount: 0,
};

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>(initialPlans);
  const [editPlan, setEditPlan] = useState<Plan | null>(null);
  const [isNew, setIsNew] = useState(false);
  const { toast } = useToast();

  const openNew = () => {
    setEditPlan({ id: `plan-${Date.now()}`, ...emptyPlan });
    setIsNew(true);
  };

  const openEdit = (plan: Plan) => {
    setEditPlan({ ...plan, features: [...plan.features] });
    setIsNew(false);
  };

  const handleSave = () => {
    if (!editPlan || !editPlan.name || !editPlan.price) {
      toast({ title: "Preencha nome e preço", variant: "destructive" });
      return;
    }
    const cleanFeatures = editPlan.features.filter(f => f.trim() !== "");
    if (isNew) {
      setPlans(prev => [...prev, { ...editPlan, features: cleanFeatures }]);
      toast({ title: `Plano "${editPlan.name}" criado` });
    } else {
      setPlans(prev => prev.map(p => p.id === editPlan.id ? { ...editPlan, features: cleanFeatures } : p));
      toast({ title: `Plano "${editPlan.name}" actualizado` });
    }
    setEditPlan(null);
  };

  const handleDelete = (id: string) => {
    const plan = plans.find(p => p.id === id);
    if (plan && plan.tenantsCount > 0) {
      toast({ title: "Não é possível eliminar plano com tenants activos", variant: "destructive" });
      return;
    }
    setPlans(prev => prev.filter(p => p.id !== id));
    toast({ title: "Plano eliminado" });
  };

  const updateFeature = (index: number, value: string) => {
    if (!editPlan) return;
    const features = [...editPlan.features];
    features[index] = value;
    setEditPlan({ ...editPlan, features });
  };

  const addFeature = () => {
    if (!editPlan) return;
    setEditPlan({ ...editPlan, features: [...editPlan.features, ""] });
  };

  const removeFeature = (index: number) => {
    if (!editPlan) return;
    setEditPlan({ ...editPlan, features: editPlan.features.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-lg font-bold text-foreground">Planos e Contratos</h1>
          <p className="text-xs text-muted-foreground">Configuração dos planos disponíveis para tenants</p>
        </div>
        <Button size="sm" className="text-xs h-8 gap-1" onClick={openNew}>
          <Plus className="h-3 w-3" /> Novo Plano
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`border-border/50 relative ${plan.popular ? "ring-2 ring-info/30" : ""}`}
          >
            {plan.popular && (
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-info text-info-foreground text-[10px] font-semibold rounded-full">
                Mais Popular
              </div>
            )}
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-bold text-foreground">{plan.name}</CardTitle>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => openEdit(plan)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                    onClick={() => handleDelete(plan.id)}
                    disabled={plan.tenantsCount > 0}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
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
              <div className="border-t border-border pt-3 space-y-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>{plan.tenantsCount} tenants neste plano</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                  <span>Máx utilizadores: {plan.maxUsers === -1 ? "∞" : plan.maxUsers}</span>
                  <span>Máx sensores: {plan.maxSensors === -1 ? "∞" : plan.maxSensors}</span>
                </div>
                <div className="text-[10px] text-muted-foreground">Retenção: {plan.retention}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit/Create Dialog */}
      <Dialog open={!!editPlan} onOpenChange={() => setEditPlan(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-sm">{isNew ? "Criar Novo Plano" : `Editar - ${editPlan?.name}`}</DialogTitle>
            <DialogDescription className="text-xs">Defina as directrizes e funcionalidades do plano</DialogDescription>
          </DialogHeader>
          {editPlan && (
            <div className="space-y-3 py-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Nome do Plano</Label>
                  <Input className="h-9 text-xs" value={editPlan.name} onChange={e => setEditPlan({ ...editPlan, name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Preço</Label>
                  <Input className="h-9 text-xs" placeholder="Ex: 350.000 Kz/mês" value={editPlan.price} onChange={e => setEditPlan({ ...editPlan, price: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs">Máx Utilizadores</Label>
                  <Input type="number" className="h-9 text-xs" value={editPlan.maxUsers} onChange={e => setEditPlan({ ...editPlan, maxUsers: parseInt(e.target.value) || 0 })} />
                  <p className="text-[9px] text-muted-foreground">-1 = ilimitado</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Máx Sensores</Label>
                  <Input type="number" className="h-9 text-xs" value={editPlan.maxSensors} onChange={e => setEditPlan({ ...editPlan, maxSensors: parseInt(e.target.value) || 0 })} />
                  <p className="text-[9px] text-muted-foreground">-1 = ilimitado</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Retenção</Label>
                  <Input className="h-9 text-xs" value={editPlan.retention} onChange={e => setEditPlan({ ...editPlan, retention: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-xs">Funcionalidades</Label>
                  <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1" onClick={addFeature}>
                    <Plus className="h-2.5 w-2.5" /> Adicionar
                  </Button>
                </div>
                {editPlan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input className="h-8 text-xs flex-1" value={f} onChange={e => updateFeature(i, e.target.value)} placeholder="Ex: Dashboard avançada" />
                    {editPlan.features.length > 1 && (
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive" onClick={() => removeFeature(i)}>
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editPlan.popular || false}
                  onChange={e => setEditPlan({ ...editPlan, popular: e.target.checked })}
                  className="rounded border-border"
                />
                <Label className="text-xs">Marcar como "Mais Popular"</Label>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" className="text-xs" onClick={() => setEditPlan(null)}>Cancelar</Button>
            <Button size="sm" className="text-xs gap-1" onClick={handleSave}>
              <Save className="h-3 w-3" /> {isNew ? "Criar Plano" : "Guardar Alterações"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
