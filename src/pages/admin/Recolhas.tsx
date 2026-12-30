import { useState } from "react";
import { PackageCheck, Clock, CheckCircle2, XCircle, Search, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const recolhas = [
  { id: "REC-001", zona: "Ingombota", rota: "Rota 1", equipa: "Delta", hora: "06:15", status: "concluída", volume: "3.2 ton" },
  { id: "REC-002", zona: "Ingombota", rota: "Rota 1", equipa: "Delta", hora: "06:32", status: "concluída", volume: "2.8 ton" },
  { id: "REC-003", zona: "Maianga", rota: "Rota 3", equipa: "Alpha", hora: "06:45", status: "concluída", volume: "4.1 ton" },
  { id: "REC-004", zona: "Maianga", rota: "Rota 3", equipa: "Alpha", hora: "07:10", status: "em andamento", volume: "-" },
  { id: "REC-005", zona: "Rangel", rota: "Rota 7", equipa: "Bravo", hora: "07:20", status: "em andamento", volume: "-" },
  { id: "REC-006", zona: "Sambizanga", rota: "Rota 5", equipa: "Echo", hora: "07:35", status: "pendente", volume: "-" },
  { id: "REC-007", zona: "Cazenga", rota: "Rota 9", equipa: "Echo", hora: "08:00", status: "não realizada", volume: "-" },
  { id: "REC-008", zona: "Viana", rota: "Rota 12", equipa: "Charlie", hora: "08:15", status: "pendente", volume: "-" },
];

const statusStyle: Record<string, { color: string; icon: React.ElementType }> = {
  "concluída": { color: "bg-success/10 text-success", icon: CheckCircle2 },
  "em andamento": { color: "bg-info/10 text-info", icon: PackageCheck },
  "pendente": { color: "bg-muted text-muted-foreground", icon: Clock },
  "não realizada": { color: "bg-destructive/10 text-destructive", icon: XCircle },
};

const zonas = ["Ingombota", "Maianga", "Rangel", "Sambizanga", "Cazenga", "Viana"];

export default function RecolhasPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterZona, setFilterZona] = useState("all");
  const { toast } = useToast();

  const filtered = recolhas.filter(r => {
    const matchSearch = r.id.toLowerCase().includes(search.toLowerCase()) || r.zona.toLowerCase().includes(search.toLowerCase()) || r.equipa.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || r.status === filterStatus;
    const matchZona = filterZona === "all" || r.zona === filterZona;
    return matchSearch && matchStatus && matchZona;
  });

  const handleExport = () => { toast({ title: "Exportação de dados de recolhas iniciada" }); };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Recolhas</h1>
        <Button size="sm" variant="outline" className="gap-1.5" onClick={handleExport}>
          <Download className="h-3.5 w-3.5" />Exportar
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total", value: recolhas.length, color: "text-foreground" },
          { label: "Concluídas", value: recolhas.filter(r => r.status === "concluída").length, color: "text-success" },
          { label: "Em Andamento", value: recolhas.filter(r => r.status === "em andamento").length, color: "text-info" },
          { label: "Não Realizadas", value: recolhas.filter(r => r.status === "não realizada").length, color: "text-destructive" },
        ].map(s => (
          <div key={s.label} className="border border-border rounded-md bg-card p-3">
            <div className={`text-lg font-semibold leading-none ${s.color}`}>{s.value}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Pesquisar por ID, zona ou equipa..." className="pl-8 h-9 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
            <Filter className="h-3 w-3 mr-1" /><SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os estados</SelectItem>
            <SelectItem value="concluída">Concluída</SelectItem>
            <SelectItem value="em andamento">Em Andamento</SelectItem>
            <SelectItem value="pendente">Pendente</SelectItem>
            <SelectItem value="não realizada">Não Realizada</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterZona} onValueChange={setFilterZona}>
          <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
            <SelectValue placeholder="Zona" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as zonas</SelectItem>
            {zonas.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-md bg-card overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left font-medium px-4 py-2.5">ID</th>
              <th className="text-left font-medium px-3 py-2.5">Zona</th>
              <th className="text-left font-medium px-3 py-2.5">Rota</th>
              <th className="text-left font-medium px-3 py-2.5">Equipa</th>
              <th className="text-center font-medium px-3 py-2.5">Hora</th>
              <th className="text-center font-medium px-3 py-2.5">Volume</th>
              <th className="text-center font-medium px-3 py-2.5">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => {
              const cfg = statusStyle[r.status];
              const Icon = cfg.icon;
              return (
                <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2.5 font-medium text-foreground">{r.id}</td>
                  <td className="px-3 py-2.5">{r.zona}</td>
                  <td className="px-3 py-2.5">{r.rota}</td>
                  <td className="px-3 py-2.5">{r.equipa}</td>
                  <td className="text-center px-3 py-2.5">{r.hora}</td>
                  <td className="text-center px-3 py-2.5">{r.volume}</td>
                  <td className="text-center px-3 py-2.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
                      <Icon className="h-3 w-3" />{r.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="py-8 text-center text-sm text-muted-foreground">Nenhuma recolha encontrada</div>}
      </div>
    </div>
  );
}
