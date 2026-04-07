import { useState } from "react";
import { ClipboardCheck, CheckCircle2, Circle, Clock, MapPin, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

interface ChecklistItem {
  id: string;
  descricao: string;
  local: string;
  prioridade: "alta" | "media" | "baixa";
  concluido: boolean;
  hora: string;
  notas?: string;
}

const initialItems: ChecklistItem[] = [
  { id: "T-001", descricao: "Verificar contentores Zona Ingombota Norte", local: "Rua da Missão", prioridade: "alta", concluido: false, hora: "06:00" },
  { id: "T-002", descricao: "Confirmar recolha contentor CT-001", local: "Largo do Ambiente", prioridade: "alta", concluido: false, hora: "06:30" },
  { id: "T-003", descricao: "Inspecionar sensor S-003 (alerta de bateria)", local: "Av. Hoji ya Henda", prioridade: "media", concluido: false, hora: "07:00" },
  { id: "T-004", descricao: "Monitorar rota R-003 — Maianga", local: "Maianga", prioridade: "media", concluido: true, hora: "07:30" },
  { id: "T-005", descricao: "Reportar estado dos contentores Sambizanga", local: "Sambizanga", prioridade: "baixa", concluido: true, hora: "08:00" },
  { id: "T-006", descricao: "Verificar ponto de recolha Cazenga", local: "Bairro Popular", prioridade: "alta", concluido: false, hora: "08:30" },
  { id: "T-007", descricao: "Confirmar manutenção camião CM-004", local: "Base Operacional", prioridade: "media", concluido: false, hora: "09:00" },
  { id: "T-008", descricao: "Registar volumes recolhidos manhã", local: "Base Operacional", prioridade: "baixa", concluido: false, hora: "10:00" },
];

const prioridadeConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  alta: { label: "Alta", variant: "destructive" },
  media: { label: "Média", variant: "default" },
  baixa: { label: "Baixa", variant: "secondary" },
};

export default function ChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems);
  const [showConcluidos, setShowConcluidos] = useState(true);
  const { toast } = useToast();

  const concluidos = items.filter((i) => i.concluido).length;
  const total = items.length;
  const progresso = Math.round((concluidos / total) * 100);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.id === id) {
          const novo = { ...i, concluido: !i.concluido };
          if (novo.concluido) {
            toast({ title: `✓ ${i.descricao}`, description: "Tarefa marcada como concluída" });
          }
          return novo;
        }
        return i;
      })
    );
  };

  const pendentes = items.filter((i) => !i.concluido);
  const concluidas = items.filter((i) => i.concluido);
  const altasPendentes = pendentes.filter((i) => i.prioridade === "alta").length;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Checklist Diária</h1>
        <p className="text-sm text-muted-foreground">Tarefas do turno atual — marque à medida que conclui.</p>
      </div>

      {/* Progress overview */}
      <Card className="border-border/50 border-l-4 border-l-info">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-info" />
              <span className="text-sm font-semibold text-foreground">Progresso do Turno</span>
            </div>
            <span className="text-lg font-bold text-foreground">{concluidos}/{total}</span>
          </div>
          <Progress value={progresso} className="h-2.5" />
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Turno: 06:00 — 14:00</span>
            {altasPendentes > 0 && (
              <span className="flex items-center gap-1 text-destructive">
                <AlertTriangle className="h-3 w-3" /> {altasPendentes} prioritária{altasPendentes > 1 ? "s" : ""} pendente{altasPendentes > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Pending tasks */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-foreground">Pendentes ({pendentes.length})</h2>
        {pendentes.map((item) => {
          const pcfg = prioridadeConfig[item.prioridade];
          return (
            <div
              key={item.id}
              className="flex items-start gap-3 p-3 rounded-md border border-border bg-card hover:bg-muted/20 transition-colors"
            >
              <button onClick={() => toggleItem(item.id)} className="mt-0.5 shrink-0">
                <Circle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{item.descricao}</p>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" /> {item.hora}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {item.local}
                  </span>
                  <Badge variant={pcfg.variant} className="text-[9px] h-4 px-1.5">{pcfg.label}</Badge>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Completed tasks */}
      {concluidas.length > 0 && (
        <div className="space-y-2">
          <button
            onClick={() => setShowConcluidos(!showConcluidos)}
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            {showConcluidos ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            Concluídas ({concluidas.length})
          </button>
          {showConcluidos && concluidas.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 p-3 rounded-md border border-border/50 bg-muted/20 opacity-70"
            >
              <button onClick={() => toggleItem(item.id)} className="mt-0.5 shrink-0">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-through">{item.descricao}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" /> {item.hora}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {item.local}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}