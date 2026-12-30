import { useState } from "react";
import {
  Bell,
  AlertTriangle,
  Wifi,
  WifiOff,
  CheckCircle2,
  Trash2,
  Filter,
  Search,
  Clock,
  Info,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SystemNotification {
  id: string;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  message: string;
  time: string;
  date: string;
  read: boolean;
  category: string;
}

const allNotifications: SystemNotification[] = [
  { id: "1", type: "critical", title: "Sensor S-005 Crítico", message: "Nível de enchimento atingiu 95% - Contentor na zona Rangel necessita de recolha urgente.", time: "14:32", date: "06/04/2026", read: false, category: "sensor" },
  { id: "2", type: "warning", title: "Bateria Baixa - S-004", message: "Sensor S-004 com apenas 18% de bateria na zona Maianga. Substituição recomendada.", time: "14:15", date: "06/04/2026", read: false, category: "sensor" },
  { id: "3", type: "critical", title: "Sensor Offline - S-006", message: "S-006 sem comunicação há 3 horas na zona Rangel. Verificar conexão.", time: "13:50", date: "06/04/2026", read: false, category: "sensor" },
  { id: "4", type: "info", title: "Rota R-001 Concluída", message: "Rota 1 concluída pela Equipa Delta com 16/16 paragens realizadas.", time: "12:45", date: "06/04/2026", read: true, category: "rota" },
  { id: "5", type: "warning", title: "Camião CM-07 Atrasado", message: "CM-07 com 20 minutos de atraso na Rota 12. Possível congestionamento.", time: "11:30", date: "06/04/2026", read: true, category: "frota" },
  { id: "6", type: "success", title: "Incidente INC-004 Resolvido", message: "Acesso desbloqueado no Kinaxixi. Equipa Bravo resolveu a ocorrência.", time: "10:20", date: "06/04/2026", read: true, category: "incidente" },
  { id: "7", type: "info", title: "Novo Colaborador Adicionado", message: "Maria Santos foi adicionada à equipa com perfil de Operador de Campo.", time: "09:15", date: "06/04/2026", read: true, category: "sistema" },
  { id: "8", type: "warning", title: "Plano Próximo do Limite", message: "Utilização de sensores a 85% do limite do plano actual. Considere upgrade.", time: "08:30", date: "06/04/2026", read: true, category: "sistema" },
  { id: "9", type: "critical", title: "Contentor a Transbordar", message: "Contentor S-009 na zona Cazenga com nível de enchimento a 98%.", time: "16:45", date: "05/04/2026", read: true, category: "sensor" },
  { id: "10", type: "success", title: "Relatório Mensal Gerado", message: "Relatório de Março 2026 gerado automaticamente e disponível para download.", time: "07:00", date: "05/04/2026", read: true, category: "sistema" },
  { id: "11", type: "info", title: "Manutenção Agendada", message: "Manutenção preventiva do camião CM-003 agendada para 08/04/2026.", time: "15:00", date: "05/04/2026", read: true, category: "frota" },
  { id: "12", type: "warning", title: "Equipa Incompleta", message: "Equipa Charlie com apenas 3/5 membros disponíveis para o turno de amanhã.", time: "14:00", date: "05/04/2026", read: true, category: "equipa" },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  critical: { icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10", label: "Crítico" },
  warning: { icon: WifiOff, color: "text-warning", bg: "bg-warning/10", label: "Aviso" },
  info: { icon: Info, color: "text-info", bg: "bg-info/10", label: "Informação" },
  success: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10", label: "Sucesso" },
};

const categoryLabels: Record<string, string> = {
  sensor: "Sensores",
  rota: "Rotas",
  frota: "Frota",
  incidente: "Incidentes",
  equipa: "Equipas",
  sistema: "Sistema",
};

export default function AdminNotificacoes() {
  const [notifications, setNotifications] = useState(allNotifications);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.type === "critical" && !n.read).length;

  const filtered = notifications.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.message.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || n.type === filterType;
    const matchCategory = filterCategory === "all" || n.category === filterCategory;
    return matchSearch && matchType && matchCategory;
  });

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Central de Notificações
          </h1>
          <p className="text-sm text-muted-foreground">Todas as notificações e alertas do sistema.</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" className="text-xs gap-1.5" onClick={markAllRead}>
            <CheckCircle2 className="h-3.5 w-3.5" />
            Marcar todas como lidas
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total", value: notifications.length, color: "text-foreground" },
          { label: "Não Lidas", value: unreadCount, color: "text-info" },
          { label: "Críticas", value: criticalCount, color: "text-destructive" },
          { label: "Hoje", value: notifications.filter(n => n.date === "06/04/2026").length, color: "text-success" },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-bold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Pesquisar notificações..." className="pl-8 h-9 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
            <Filter className="h-3 w-3 mr-1" />
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os tipos</SelectItem>
            <SelectItem value="critical">Crítico</SelectItem>
            <SelectItem value="warning">Aviso</SelectItem>
            <SelectItem value="info">Informação</SelectItem>
            <SelectItem value="success">Sucesso</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas categorias</SelectItem>
            {Object.entries(categoryLabels).map(([k, v]) => (
              <SelectItem key={k} value={k}>{v}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Notifications List */}
      <Card className="border-border/50">
        <CardContent className="p-0 divide-y divide-border">
          {filtered.map(n => {
            const cfg = typeConfig[n.type];
            const Icon = cfg.icon;
            return (
              <div
                key={n.id}
                className={`flex items-start gap-3 px-4 py-3 hover:bg-muted/30 transition-colors ${!n.read ? "bg-muted/10 border-l-2 border-l-primary" : ""}`}
              >
                <div className={`p-2 rounded-lg ${cfg.bg} mt-0.5 shrink-0`}>
                  <Icon className={`h-4 w-4 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0 cursor-pointer" onClick={() => markRead(n.id)}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-foreground">{n.title}</span>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-info shrink-0" />}
                    <Badge variant="outline" className="text-[9px] font-normal ml-auto hidden sm:inline-flex">
                      {categoryLabels[n.category]}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{n.date} às {n.time}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => deleteNotification(n.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">Nenhuma notificação encontrada</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
