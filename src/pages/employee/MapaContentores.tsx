import { useState } from "react";
import { MapPinned, Trash2, Battery, Signal, Thermometer, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Contentor {
  id: string;
  zona: string;
  nivel: number;
  bateria: number;
  sinal: "forte" | "medio" | "fraco";
  ultimaRecolha: string;
  lat: number;
  lng: number;
  tipo: "organico" | "reciclavel" | "geral";
}

const contentores: Contentor[] = [
  { id: "CT-001", zona: "Ingombota", nivel: 92, bateria: 78, sinal: "forte", ultimaRecolha: "04/04 06:15", lat: -8.838, lng: 13.234, tipo: "geral" },
  { id: "CT-002", zona: "Ingombota", nivel: 45, bateria: 85, sinal: "forte", ultimaRecolha: "04/04 06:32", lat: -8.836, lng: 13.237, tipo: "reciclavel" },
  { id: "CT-003", zona: "Maianga", nivel: 88, bateria: 62, sinal: "medio", ultimaRecolha: "03/04 14:10", lat: -8.840, lng: 13.228, tipo: "organico" },
  { id: "CT-004", zona: "Maianga", nivel: 30, bateria: 91, sinal: "forte", ultimaRecolha: "04/04 07:10", lat: -8.843, lng: 13.225, tipo: "geral" },
  { id: "CT-005", zona: "Rangel", nivel: 95, bateria: 45, sinal: "fraco", ultimaRecolha: "02/04 07:20", lat: -8.845, lng: 13.240, tipo: "geral" },
  { id: "CT-006", zona: "Sambizanga", nivel: 60, bateria: 73, sinal: "medio", ultimaRecolha: "03/04 07:35", lat: -8.830, lng: 13.245, tipo: "reciclavel" },
  { id: "CT-007", zona: "Cazenga", nivel: 75, bateria: 55, sinal: "medio", ultimaRecolha: "03/04 08:00", lat: -8.835, lng: 13.250, tipo: "organico" },
  { id: "CT-008", zona: "Viana", nivel: 20, bateria: 95, sinal: "forte", ultimaRecolha: "04/04 08:30", lat: -8.850, lng: 13.255, tipo: "geral" },
];

function nivelColor(n: number) {
  if (n >= 85) return "text-destructive";
  if (n >= 60) return "text-warning";
  return "text-success";
}

function nivelBg(n: number) {
  if (n >= 85) return "bg-destructive";
  if (n >= 60) return "bg-warning";
  return "bg-success";
}

const sinalConfig: Record<string, { label: string; color: string }> = {
  forte: { label: "Forte", color: "text-success" },
  medio: { label: "Médio", color: "text-warning" },
  fraco: { label: "Fraco", color: "text-destructive" },
};

const tipoLabels: Record<string, string> = {
  organico: "Orgânico",
  reciclavel: "Reciclável",
  geral: "Geral",
};

// SVG Map positions for visualization
const mapPositions: Record<string, { x: number; y: number }> = {
  "CT-001": { x: 35, y: 30 },
  "CT-002": { x: 42, y: 25 },
  "CT-003": { x: 25, y: 45 },
  "CT-004": { x: 20, y: 55 },
  "CT-005": { x: 55, y: 60 },
  "CT-006": { x: 65, y: 20 },
  "CT-007": { x: 70, y: 45 },
  "CT-008": { x: 80, y: 65 },
};

export default function MapaContentores() {
  const [selected, setSelected] = useState<Contentor | null>(null);
  const [filterZona, setFilterZona] = useState("all");

  const zonas = [...new Set(contentores.map((c) => c.zona))];
  const filtered = filterZona === "all" ? contentores : contentores.filter((c) => c.zona === filterZona);

  const criticos = contentores.filter((c) => c.nivel >= 85).length;
  const altos = contentores.filter((c) => c.nivel >= 60 && c.nivel < 85).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Mapa de Contentores</h1>
          <p className="text-sm text-muted-foreground">Visualize o estado dos contentores em tempo real.</p>
        </div>
        <Select value={filterZona} onValueChange={setFilterZona}>
          <SelectTrigger className="w-full sm:w-40 h-9 text-xs">
            <SelectValue placeholder="Zona" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as zonas</SelectItem>
            {zonas.map((z) => (
              <SelectItem key={z} value={z}>{z}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-border/50">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-destructive">{criticos}</div>
            <div className="text-[10px] text-muted-foreground">Críticos (≥85%)</div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-warning">{altos}</div>
            <div className="text-[10px] text-muted-foreground">Altos (60-84%)</div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-3 text-center">
            <div className="text-lg font-bold text-success">{contentores.length - criticos - altos}</div>
            <div className="text-[10px] text-muted-foreground">Normal (&lt;60%)</div>
          </CardContent>
        </Card>
      </div>

      {/* Map */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <MapPinned className="h-4 w-4 text-info" />
            Mapa Operacional
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full aspect-[16/9] bg-muted/20 rounded-lg border border-border overflow-hidden">
            <svg viewBox="0 0 100 80" className="w-full h-full">
              {/* Grid lines */}
              {[20, 40, 60, 80].map((x) => (
                <line key={`v${x}`} x1={x} y1={0} x2={x} y2={80} stroke="hsl(var(--border))" strokeWidth={0.2} strokeDasharray="1,1" />
              ))}
              {[20, 40, 60].map((y) => (
                <line key={`h${y}`} x1={0} y1={y} x2={100} y2={y} stroke="hsl(var(--border))" strokeWidth={0.2} strokeDasharray="1,1" />
              ))}

              {/* Zones */}
              <text x={30} y={8} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Ingombota</text>
              <text x={22} y={38} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Maianga</text>
              <text x={55} y={50} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Rangel</text>
              <text x={65} y={12} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Sambizanga</text>
              <text x={70} y={38} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Cazenga</text>
              <text x={80} y={58} textAnchor="middle" className="fill-muted-foreground" fontSize={3}>Viana</text>

              {/* Contentor markers */}
              {filtered.map((c) => {
                const pos = mapPositions[c.id];
                if (!pos) return null;
                const fillColor = c.nivel >= 85 ? "hsl(var(--destructive))" : c.nivel >= 60 ? "hsl(var(--warning))" : "hsl(var(--success))";
                return (
                  <g key={c.id} onClick={() => setSelected(c)} className="cursor-pointer">
                    {/* Pulse */}
                    <circle cx={pos.x} cy={pos.y} r={4} fill={fillColor} opacity={0.15}>
                      <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.15;0.05;0.15" dur="2s" repeatCount="indefinite" />
                    </circle>
                    {/* Bin icon (simplified) */}
                    <rect x={pos.x - 2} y={pos.y - 2.5} width={4} height={4} rx={0.5} fill={fillColor} stroke="hsl(var(--background))" strokeWidth={0.3} />
                    <line x1={pos.x - 1.5} y1={pos.y - 2} x2={pos.x + 1.5} y2={pos.y - 2} stroke="hsl(var(--background))" strokeWidth={0.4} />
                    <text x={pos.x} y={pos.y + 5} textAnchor="middle" fontSize={2} className="fill-foreground font-medium">{c.id}</text>
                    <text x={pos.x} y={pos.y + 7.5} textAnchor="middle" fontSize={1.8} fill={fillColor}>{c.nivel}%</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </CardContent>
      </Card>

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {filtered.map((c) => (
          <div
            key={c.id}
            onClick={() => setSelected(c)}
            className="border border-border rounded-md bg-card p-3 hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Trash2 className={`h-4 w-4 ${nivelColor(c.nivel)}`} />
                <span className="text-sm font-semibold text-foreground">{c.id}</span>
              </div>
              <Badge variant={c.nivel >= 85 ? "destructive" : "secondary"} className="text-[9px]">{tipoLabels[c.tipo]}</Badge>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Nível</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-14 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${nivelBg(c.nivel)}`} style={{ width: `${c.nivel}%` }} />
                  </div>
                  <span className={`font-semibold ${nivelColor(c.nivel)}`}>{c.nivel}%</span>
                </div>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Zona</span><span className="text-foreground">{c.zona}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Última Recolha</span><span className="text-foreground">{c.ultimaRecolha}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Trash2 className={`h-4 w-4 ${selected ? nivelColor(selected.nivel) : ""}`} />
              {selected?.id} - {selected?.zona}
            </DialogTitle>
            <DialogDescription>Detalhes do contentor em tempo real.</DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground flex items-center gap-1.5"><Trash2 className="h-3.5 w-3.5" /> Nível de Enchimento</span>
                <span className={`font-bold ${nivelColor(selected.nivel)}`}>{selected.nivel}%</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground flex items-center gap-1.5"><Battery className="h-3.5 w-3.5" /> Bateria</span>
                <span className="font-medium text-foreground">{selected.bateria}%</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground flex items-center gap-1.5"><Signal className="h-3.5 w-3.5" /> Sinal</span>
                <span className={`font-medium ${sinalConfig[selected.sinal].color}`}>{sinalConfig[selected.sinal].label}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Tipo</span>
                <span className="font-medium text-foreground">{tipoLabels[selected.tipo]}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Última Recolha</span>
                <span className="font-medium text-foreground">{selected.ultimaRecolha}</span>
              </div>
              {selected.nivel >= 85 && (
                <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
                  <p className="text-xs text-destructive">Contentor em nível crítico - recolha prioritária recomendada.</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}