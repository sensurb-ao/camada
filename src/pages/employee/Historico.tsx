import { useState } from "react";
import { PackageCheck, Clock, CheckCircle2, XCircle, Search, Filter, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const recolhasHistorico = [
  { id: "REC-142", zona: "Ingombota", rota: "Rota 1", data: "04/04/2026", hora: "06:15", status: "concluída", volume: "3.2 ton", contentor: "S-001" },
  { id: "REC-141", zona: "Ingombota", rota: "Rota 1", data: "04/04/2026", hora: "06:32", status: "concluída", volume: "2.8 ton", contentor: "S-002" },
  { id: "REC-140", zona: "Maianga", rota: "Rota 3", data: "04/04/2026", hora: "06:45", status: "concluída", volume: "4.1 ton", contentor: "S-003" },
  { id: "REC-139", zona: "Maianga", rota: "Rota 3", data: "04/04/2026", hora: "07:10", status: "não realizada", volume: "-", contentor: "S-004" },
  { id: "REC-138", zona: "Rangel", rota: "Rota 7", data: "03/04/2026", hora: "07:20", status: "concluída", volume: "3.5 ton", contentor: "S-005" },
  { id: "REC-137", zona: "Sambizanga", rota: "Rota 5", data: "03/04/2026", hora: "07:35", status: "concluída", volume: "2.9 ton", contentor: "S-007" },
  { id: "REC-136", zona: "Cazenga", rota: "Rota 9", data: "03/04/2026", hora: "08:00", status: "não realizada", volume: "-", contentor: "S-009" },
  { id: "REC-135", zona: "Ingombota", rota: "Rota 2", data: "03/04/2026", hora: "14:10", status: "concluída", volume: "3.8 ton", contentor: "S-001" },
  { id: "REC-134", zona: "Maianga", rota: "Rota 8", data: "02/04/2026", hora: "14:30", status: "concluída", volume: "2.6 ton", contentor: "S-011" },
  { id: "REC-133", zona: "Rangel", rota: "Rota 7", data: "02/04/2026", hora: "06:30", status: "concluída", volume: "4.4 ton", contentor: "S-005" },
  { id: "REC-132", zona: "Sambizanga", rota: "Rota 5", data: "02/04/2026", hora: "07:00", status: "concluída", volume: "3.1 ton", contentor: "S-008" },
  { id: "REC-131", zona: "Cazenga", rota: "Rota 9", data: "01/04/2026", hora: "08:15", status: "não realizada", volume: "-", contentor: "S-010" },
];

const statusStyle: Record<string, { color: string; icon: React.ElementType; badge: "default" | "secondary" | "destructive" }> = {
  "concluída": { color: "text-success", icon: CheckCircle2, badge: "default" },
  "não realizada": { color: "text-destructive", icon: XCircle, badge: "destructive" },
};

export default function HistoricoRecolhas() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = recolhasHistorico.filter((r) => {
    const matchSearch = r.id.toLowerCase().includes(search.toLowerCase()) || r.zona.toLowerCase().includes(search.toLowerCase()) || r.contentor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const concluidas = recolhasHistorico.filter((r) => r.status === "concluída").length;
  const naoRealizadas = recolhasHistorico.filter((r) => r.status === "não realizada").length;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Histórico de Recolhas</h1>
        <p className="text-sm text-muted-foreground">Registo completo das recolhas realizadas e não realizadas.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: "Total", value: recolhasHistorico.length, color: "text-foreground" },
          { label: "Concluídas", value: concluidas, color: "text-success" },
          { label: "Não Realizadas", value: naoRealizadas, color: "text-destructive" },
        ].map((s) => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-bold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Pesquisar por ID, zona ou contentor..." className="pl-8 h-9 text-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
            <Filter className="h-3 w-3 mr-1" />
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="concluída">Concluídas</SelectItem>
            <SelectItem value="não realizada">Não Realizadas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-md bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">ID</th>
                <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">Data</th>
                <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell">Hora</th>
                <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">Zona</th>
                <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground hidden md:table-cell">Rota</th>
                <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground hidden md:table-cell">Contentor</th>
                <th className="text-center px-3 py-2.5 font-semibold text-muted-foreground hidden sm:table-cell">Volume</th>
                <th className="text-center px-3 py-2.5 font-semibold text-muted-foreground">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((r) => {
                const cfg = statusStyle[r.status];
                const Icon = cfg.icon;
                return (
                  <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-2.5 font-medium text-foreground">{r.id}</td>
                    <td className="px-3 py-2.5 text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3 hidden sm:inline" />{r.data}
                    </td>
                    <td className="px-3 py-2.5 text-muted-foreground hidden sm:table-cell">{r.hora}</td>
                    <td className="px-3 py-2.5 text-foreground">{r.zona}</td>
                    <td className="px-3 py-2.5 text-muted-foreground hidden md:table-cell">{r.rota}</td>
                    <td className="px-3 py-2.5 text-muted-foreground hidden md:table-cell">{r.contentor}</td>
                    <td className="text-center px-3 py-2.5 text-muted-foreground hidden sm:table-cell">{r.volume}</td>
                    <td className="text-center px-3 py-2.5">
                      <Badge variant={cfg.badge} className="text-[10px] gap-1">
                        <Icon className="h-3 w-3" />
                        {r.status}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-8 text-center text-sm text-muted-foreground">Nenhuma recolha encontrada</div>
        )}
      </div>
    </div>
  );
}
