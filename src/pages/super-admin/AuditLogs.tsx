import { useState } from "react";
import { ScrollText, Search, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AuditLog } from "@/types/auth";

const mockLogs: AuditLog[] = [
  { id: "log-001", action: "Tenant criado", actor: "Super Admin", target: "CleanCity Benguela", timestamp: "2025-03-30 14:22", details: "Plano Base atribuído" },
  { id: "log-002", action: "Utilizador registado", actor: "Super Admin", target: "João Silva — LuandaLimpa", timestamp: "2025-03-30 10:15", details: "Perfil: Operador de Campo" },
  { id: "log-003", action: "Tenant suspenso", actor: "Super Admin", target: "VerdeAngola, SA", timestamp: "2025-03-29 16:45", details: "Motivo: Pagamento em atraso" },
  { id: "log-004", action: "Plano atualizado", actor: "Super Admin", target: "EcoRecolha Angola", timestamp: "2025-03-28 09:30", details: "Base → Profissional" },
  { id: "log-005", action: "Utilizador desactivado", actor: "Super Admin", target: "Pedro Neto — EcoRecolha", timestamp: "2025-03-27 11:00", details: "Acesso removido por inactividade" },
  { id: "log-006", action: "Sensores provisionados", actor: "Super Admin", target: "WasteControl Lobito", timestamp: "2025-03-26 15:20", details: "Lote de 25 sensores adicionado" },
  { id: "log-007", action: "Login falhado", actor: "admin@verdeangola.ao", target: "VerdeAngola, SA", timestamp: "2025-03-25 08:10", details: "Tentativa 3/5 — conta activa" },
  { id: "log-008", action: "Tenant reactivado", actor: "Super Admin", target: "Limpa Huambo", timestamp: "2025-03-24 14:00", details: "Pagamento confirmado" },
  { id: "log-009", action: "Utilizador registado", actor: "Super Admin", target: "Miguel Costa — WasteControl", timestamp: "2025-03-23 10:45", details: "Perfil: Visualizador" },
  { id: "log-010", action: "Configuração alterada", actor: "Super Admin", target: "Plataforma", timestamp: "2025-03-22 16:30", details: "Timeout de sessão: 8h → 12h" },
];

const actionColors: Record<string, string> = {
  "Tenant criado": "text-info",
  "Utilizador registado": "text-success",
  "Tenant suspenso": "text-destructive",
  "Plano atualizado": "text-warning",
  "Utilizador desactivado": "text-destructive",
  "Sensores provisionados": "text-success",
  "Login falhado": "text-destructive",
  "Tenant reactivado": "text-success",
  "Configuração alterada": "text-info",
};

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");
  const [filterAction, setFilterAction] = useState("todos");

  const actions = [...new Set(mockLogs.map((l) => l.action))];

  const filtered = mockLogs.filter((l) => {
    const matchesSearch =
      l.target.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase());
    const matchesAction = filterAction === "todos" || l.action === filterAction;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground">Logs de Auditoria</h1>
        <p className="text-xs text-muted-foreground">
          Registo completo de todas as acções na plataforma
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Pesquisar nos logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-9 text-xs"
          />
        </div>
        <Select value={filterAction} onValueChange={setFilterAction}>
          <SelectTrigger className="w-full sm:w-48 h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todas as Acções</SelectItem>
            {actions.map((a) => (
              <SelectItem key={a} value={a}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Logs */}
      <Card className="border-border/50">
        <CardContent className="p-0 divide-y divide-border/50">
          {filtered.map((log) => (
            <div key={log.id} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
              <div className="p-1.5 rounded-md bg-muted mt-0.5 shrink-0">
                <ScrollText className={`h-3.5 w-3.5 ${actionColors[log.action] ?? "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <p className="text-xs font-medium text-foreground">{log.action}</p>
                  <span className="text-[10px] text-muted-foreground/60 shrink-0">{log.timestamp}</span>
                </div>
                <p className="text-[11px] text-muted-foreground">{log.target}</p>
                <p className="text-[10px] text-muted-foreground/80 mt-0.5">{log.details}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-8 text-xs text-muted-foreground">
              Nenhum log encontrado.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
