import { useState } from "react";
import { FileBarChart, Download, Calendar, Plus, Eye, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Report {
  name: string;
  type: string;
  date: string;
  size: string;
  status: string;
}

const initialReports: Report[] = [
  { name: "Relatório Diário de Recolhas", type: "Operacional", date: "05/04/2026", size: "2.4 MB", status: "disponível" },
  { name: "Performance das Equipas - Semanal", type: "Performance", date: "31/03/2026", size: "1.8 MB", status: "disponível" },
  { name: "Análise de Incidentes - Março", type: "Incidentes", date: "01/03/2026", size: "3.1 MB", status: "disponível" },
  { name: "Volume por Zona - Fevereiro", type: "Analítico", date: "28/02/2026", size: "4.2 MB", status: "disponível" },
  { name: "Eficiência de Rotas - Semanal", type: "Operacional", date: "07/03/2026", size: "1.5 MB", status: "disponível" },
  { name: "Manutenção da Frota - Mensal", type: "Frota", date: "01/03/2026", size: "2.7 MB", status: "disponível" },
];

const typeColor: Record<string, string> = {
  Operacional: "bg-info/10 text-info",
  Performance: "bg-success/10 text-success",
  Incidentes: "bg-destructive/10 text-destructive",
  "Analítico": "bg-warning/10 text-warning",
  Frota: "bg-primary/10 text-primary",
};

const reportTypes = ["Operacional", "Performance", "Incidentes", "Analítico", "Frota"];

export default function RelatoriosPage() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [showGenerate, setShowGenerate] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selected, setSelected] = useState<Report | null>(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [form, setForm] = useState({ name: "", type: "Operacional" });
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!form.name) { toast({ title: "Insira o nome do relatório", variant: "destructive" }); return; }
    const novo: Report = {
      name: form.name,
      type: form.type,
      date: new Date().toLocaleDateString("pt-AO"),
      size: `${(Math.random() * 4 + 0.5).toFixed(1)} MB`,
      status: "disponível",
    };
    setReports(prev => [novo, ...prev]);
    setShowGenerate(false);
    setForm({ name: "", type: "Operacional" });
    toast({ title: "Relatório gerado com sucesso" });
  };

  const handleDownload = (name: string) => {
    toast({ title: `A descarregar "${name}"...` });
  };

  const handleExportAll = () => {
    toast({ title: "Exportação de todos os relatórios iniciada" });
  };

  const filtered = reports.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || r.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-foreground">Relatórios</h1>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleExportAll} className="gap-1.5">
            <Download className="h-3.5 w-3.5" />Exportar Todos
          </Button>
          <Dialog open={showGenerate} onOpenChange={setShowGenerate}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Gerar Relatório</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Gerar Novo Relatório</DialogTitle>
                <DialogDescription>Defina o tipo e nome do relatório a gerar.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-2"><Label>Nome do Relatório</Label><Input placeholder="Ex: Análise Semanal de Recolhas" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
                <div className="grid gap-2">
                  <Label>Tipo</Label>
                  <Select value={form.type} onValueChange={v => setForm(p => ({ ...p, type: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{reportTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <Button onClick={handleGenerate} className="mt-2">Gerar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="Pesquisar relatório..." className="pl-8 h-9 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
            <Filter className="h-3 w-3 mr-1" /><SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os tipos</SelectItem>
            {reportTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-md bg-card divide-y divide-border">
        {filtered.map((r, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
            <div className="p-1.5 rounded bg-primary/10 shrink-0"><FileBarChart className="h-4 w-4 text-primary" /></div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-foreground">{r.name}</div>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${typeColor[r.type]}`}>{r.type}</span>
                <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{r.date}</span>
                <span className="text-[10px] text-muted-foreground">{r.size}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => { setSelected(r); setShowPreview(true); }}>
                <Eye className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => handleDownload(r.name)}>
                <Download className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="py-8 text-center text-sm text-muted-foreground">Nenhum relatório encontrado</div>}
      </div>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent>
          <DialogHeader><DialogTitle>{selected?.name}</DialogTitle><DialogDescription>Pré-visualização do relatório.</DialogDescription></DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="space-y-3 text-sm">
                {[
                  { l: "Tipo", v: selected.type },
                  { l: "Data", v: selected.date },
                  { l: "Tamanho", v: selected.size },
                  { l: "Estado", v: selected.status },
                ].map(i => (
                  <div key={i.l} className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground">{i.l}</span>
                    <span className="text-foreground font-medium">{i.v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-muted/30 border border-border rounded-md p-4 text-xs text-muted-foreground text-center">
                Pré-visualização do conteúdo do relatório estará disponível com a integração do backend.
              </div>
              <Button className="w-full gap-1.5" onClick={() => handleDownload(selected.name)}>
                <Download className="h-3.5 w-3.5" />Descarregar Relatório
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
