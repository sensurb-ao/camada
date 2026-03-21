import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import {
  Wifi, WifiOff, BatteryLow, AlertTriangle, Plus, Search, Filter,
  MapPin, ThermometerSun, Signal, Calendar, X, Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface Sensor {
  id: string;
  zone: string;
  fill: number;
  battery: number;
  status: "online" | "low_battery" | "alert" | "offline";
  lastUpdate: string;
  type: string;
  lat: string;
  lng: string;
  installedAt: string;
  model: string;
}

const initialSensors: Sensor[] = [
  { id: "S-001", zone: "Ingombota", fill: 72, battery: 92, status: "online", lastUpdate: "2 min", type: "Contentor", lat: "-8.838", lng: "13.234", installedAt: "2024-01-15", model: "SmartBin Pro 200" },
  { id: "S-002", zone: "Ingombota", fill: 45, battery: 78, status: "online", lastUpdate: "3 min", type: "Contentor", lat: "-8.840", lng: "13.236", installedAt: "2024-01-15", model: "SmartBin Pro 200" },
  { id: "S-003", zone: "Maianga", fill: 88, battery: 65, status: "online", lastUpdate: "1 min", type: "Contentor", lat: "-8.830", lng: "13.240", installedAt: "2024-02-10", model: "SmartBin Pro 200" },
  { id: "S-004", zone: "Maianga", fill: 30, battery: 18, status: "low_battery", lastUpdate: "8 min", type: "Contentor", lat: "-8.828", lng: "13.242", installedAt: "2024-02-10", model: "SmartBin Lite 100" },
  { id: "S-005", zone: "Rangel", fill: 95, battery: 85, status: "alert", lastUpdate: "1 min", type: "Contentor", lat: "-8.845", lng: "13.250", installedAt: "2024-03-05", model: "SmartBin Pro 200" },
  { id: "S-006", zone: "Rangel", fill: 0, battery: 0, status: "offline", lastUpdate: "3h", type: "Contentor", lat: "-8.848", lng: "13.252", installedAt: "2024-03-05", model: "SmartBin Lite 100" },
  { id: "S-007", zone: "Sambizanga", fill: 60, battery: 71, status: "online", lastUpdate: "4 min", type: "Contentor", lat: "-8.820", lng: "13.230", installedAt: "2024-04-20", model: "SmartBin Pro 200" },
  { id: "S-008", zone: "Sambizanga", fill: 82, battery: 45, status: "alert", lastUpdate: "2 min", type: "Contentor", lat: "-8.822", lng: "13.228", installedAt: "2024-04-20", model: "SmartBin Pro 200" },
  { id: "S-009", zone: "Cazenga", fill: 38, battery: 88, status: "online", lastUpdate: "1 min", type: "Contentor", lat: "-8.850", lng: "13.260", installedAt: "2024-05-12", model: "SmartBin Lite 100" },
  { id: "S-010", zone: "Cazenga", fill: 55, battery: 55, status: "online", lastUpdate: "5 min", type: "Contentor", lat: "-8.852", lng: "13.262", installedAt: "2024-05-12", model: "SmartBin Pro 200" },
  { id: "S-011", zone: "Maianga", fill: 20, battery: 94, status: "online", lastUpdate: "2 min", type: "Contentor", lat: "-8.832", lng: "13.244", installedAt: "2024-06-01", model: "SmartBin Lite 100" },
  { id: "S-012", zone: "Ingombota", fill: 67, battery: 12, status: "low_battery", lastUpdate: "12 min", type: "Contentor", lat: "-8.842", lng: "13.238", installedAt: "2024-06-01", model: "SmartBin Pro 200" },
];

const statusCfg: Record<string, { label: string; color: string; badgeVariant: "default" | "secondary" | "destructive" | "outline" }> = {
  online: { label: "Online", color: "text-success", badgeVariant: "default" },
  low_battery: { label: "Bateria Baixa", color: "text-warning", badgeVariant: "secondary" },
  alert: { label: "Cheio", color: "text-destructive", badgeVariant: "destructive" },
  offline: { label: "Offline", color: "text-muted-foreground", badgeVariant: "outline" },
};

function getFillColor(fill: number) {
  if (fill >= 85) return "bg-destructive";
  if (fill >= 60) return "bg-warning";
  return "bg-success";
}

function getFillTextColor(fill: number) {
  if (fill >= 85) return "text-destructive";
  if (fill >= 60) return "text-warning";
  return "text-success";
}

export default function SensoresPage() {
  const [sensors, setSensors] = useState<Sensor[]>(initialSensors);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterZone, setFilterZone] = useState<string>("all");
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(null);
  const [showRegister, setShowRegister] = useState(false);
  const [newSensor, setNewSensor] = useState({ zone: "", type: "Contentor", model: "SmartBin Pro 200", lat: "", lng: "" });

  const zones = [...new Set(sensors.map(s => s.zone))];

  const filtered = sensors.filter(s => {
    const matchSearch = s.id.toLowerCase().includes(search.toLowerCase()) || s.zone.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || s.status === filterStatus;
    const matchZone = filterZone === "all" || s.zone === filterZone;
    return matchSearch && matchStatus && matchZone;
  });

  const handleRegister = () => {
    const nextId = `S-${String(sensors.length + 1).padStart(3, "0")}`;
    const sensor: Sensor = {
      id: nextId,
      zone: newSensor.zone || "Ingombota",
      fill: 0,
      battery: 100,
      status: "online",
      lastUpdate: "agora",
      type: newSensor.type,
      lat: newSensor.lat || "-8.838",
      lng: newSensor.lng || "13.234",
      installedAt: new Date().toISOString().split("T")[0],
      model: newSensor.model,
    };
    setSensors(prev => [...prev, sensor]);
    setShowRegister(false);
    setNewSensor({ zone: "", type: "Contentor", model: "SmartBin Pro 200", lat: "", lng: "" });
  };

  const online = sensors.filter(s => s.status === "online").length;
  const alerts = sensors.filter(s => s.status === "alert").length;
  const lowBat = sensors.filter(s => s.status === "low_battery").length;
  const offline = sensors.filter(s => s.status === "offline").length;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-bold text-foreground">Sensores IoT</h1>
                <p className="text-xs text-muted-foreground">Gestão e monitoramento de sensores da rede</p>
              </div>
              <Dialog open={showRegister} onOpenChange={setShowRegister}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-1.5">
                    <Plus className="h-3.5 w-3.5" />
                    Registar Sensor
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Registar Novo Sensor</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                      <Label>Zona</Label>
                      <Select value={newSensor.zone} onValueChange={v => setNewSensor(p => ({ ...p, zone: v }))}>
                        <SelectTrigger><SelectValue placeholder="Selecionar zona" /></SelectTrigger>
                        <SelectContent>
                          {zones.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Modelo</Label>
                      <Select value={newSensor.model} onValueChange={v => setNewSensor(p => ({ ...p, model: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SmartBin Pro 200">SmartBin Pro 200</SelectItem>
                          <SelectItem value="SmartBin Lite 100">SmartBin Lite 100</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label>Tipo de Contentor</Label>
                      <Select value={newSensor.type} onValueChange={v => setNewSensor(p => ({ ...p, type: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Contentor">Contentor</SelectItem>
                          <SelectItem value="Papeleira">Papeleira</SelectItem>
                          <SelectItem value="Ecoponto">Ecoponto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="grid gap-2">
                        <Label>Latitude</Label>
                        <Input placeholder="-8.838" value={newSensor.lat} onChange={e => setNewSensor(p => ({ ...p, lat: e.target.value }))} />
                      </div>
                      <div className="grid gap-2">
                        <Label>Longitude</Label>
                        <Input placeholder="13.234" value={newSensor.lng} onChange={e => setNewSensor(p => ({ ...p, lng: e.target.value }))} />
                      </div>
                    </div>
                    <Button onClick={handleRegister} className="mt-2">Registar</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Online", value: online, icon: Wifi, color: "text-success", bg: "bg-success/10" },
                { label: "Cheios", value: alerts, icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
                { label: "Bat. Baixa", value: lowBat, icon: BatteryLow, color: "text-warning", bg: "bg-warning/10" },
                { label: "Offline", value: offline, icon: WifiOff, color: "text-muted-foreground", bg: "bg-muted" },
              ].map(s => (
                <div key={s.label} className="border border-border rounded-md bg-card p-3 flex items-center gap-3">
                  <div className={`p-2 rounded-md ${s.bg}`}>
                    <s.icon className={`h-4 w-4 ${s.color}`} />
                  </div>
                  <div>
                    <span className={`text-xl font-bold ${s.color}`}>{s.value}</span>
                    <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input placeholder="Pesquisar sensor ou zona..." className="pl-8 h-9 text-xs" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
                  <Filter className="h-3 w-3 mr-1" />
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os estados</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="alert">Cheio</SelectItem>
                  <SelectItem value="low_battery">Bateria Baixa</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterZone} onValueChange={setFilterZone}>
                <SelectTrigger className="w-full sm:w-36 h-9 text-xs">
                  <MapPin className="h-3 w-3 mr-1" />
                  <SelectValue placeholder="Zona" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as zonas</SelectItem>
                  {zones.map(z => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {/* Sensor table */}
            <div className="border border-border rounded-md bg-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">ID</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Zona</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Estado</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Nível</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Bateria</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Modelo</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Última Leitura</th>
                      <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filtered.map(s => {
                      const cfg = statusCfg[s.status];
                      return (
                        <tr key={s.id} className="hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-2.5 font-semibold text-foreground">{s.id}</td>
                          <td className="px-4 py-2.5 text-muted-foreground">{s.zone}</td>
                          <td className="px-4 py-2.5">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${s.status === "online" ? "bg-success/10 text-success" : s.status === "alert" ? "bg-destructive/10 text-destructive" : s.status === "low_battery" ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"}`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${s.status === "online" ? "bg-success" : s.status === "alert" ? "bg-destructive" : s.status === "low_battery" ? "bg-warning" : "bg-muted-foreground"}`} />
                              {cfg.label}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                                <div className={`h-full rounded-full ${getFillColor(s.fill)}`} style={{ width: `${s.fill}%` }} />
                              </div>
                              <span className={`font-medium ${getFillTextColor(s.fill)}`}>{s.fill}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-2.5">
                            <span className={s.battery <= 20 ? "text-destructive font-medium" : "text-muted-foreground"}>{s.battery}%</span>
                          </td>
                          <td className="px-4 py-2.5 text-muted-foreground">{s.model}</td>
                          <td className="px-4 py-2.5 text-muted-foreground">{s.lastUpdate} atrás</td>
                          <td className="px-4 py-2.5 text-right">
                            <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] gap-1" onClick={() => setSelectedSensor(s)}>
                              <Eye className="h-3 w-3" />
                              Detalhes
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {filtered.length === 0 && (
                <div className="py-8 text-center text-sm text-muted-foreground">Nenhum sensor encontrado</div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Sensor detail dialog */}
      <Dialog open={!!selectedSensor} onOpenChange={open => !open && setSelectedSensor(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Signal className="h-4 w-4 text-info" />
              Sensor {selectedSensor?.id}
            </DialogTitle>
          </DialogHeader>
          {selectedSensor && <SensorDetail sensor={selectedSensor} />}
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}

function SensorDetail({ sensor }: { sensor: Sensor }) {
  const cfg = statusCfg[sensor.status];
  return (
    <div className="space-y-4">
      {/* Status header */}
      <div className="flex items-center gap-3 p-3 rounded-md bg-muted/30 border border-border">
        <div className={`p-2 rounded-md ${sensor.status === "online" ? "bg-success/10" : sensor.status === "alert" ? "bg-destructive/10" : sensor.status === "low_battery" ? "bg-warning/10" : "bg-muted"}`}>
          {sensor.status === "online" ? <Wifi className="h-5 w-5 text-success" /> : sensor.status === "offline" ? <WifiOff className="h-5 w-5 text-muted-foreground" /> : sensor.status === "alert" ? <AlertTriangle className="h-5 w-5 text-destructive" /> : <BatteryLow className="h-5 w-5 text-warning" />}
        </div>
        <div>
          <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
          <p className="text-[10px] text-muted-foreground">Última leitura: {sensor.lastUpdate} atrás</p>
        </div>
      </div>

      {/* Fill & battery gauges */}
      <div className="grid grid-cols-2 gap-3">
        <div className="border border-border rounded-md p-3 text-center">
          <span className="text-[10px] text-muted-foreground block mb-1">Nível Enchimento</span>
          <span className={`text-2xl font-bold ${getFillTextColor(sensor.fill)}`}>{sensor.fill}%</span>
          <div className="w-full h-2 rounded-full bg-muted mt-2 overflow-hidden">
            <div className={`h-full rounded-full ${getFillColor(sensor.fill)}`} style={{ width: `${sensor.fill}%` }} />
          </div>
        </div>
        <div className="border border-border rounded-md p-3 text-center">
          <span className="text-[10px] text-muted-foreground block mb-1">Bateria</span>
          <span className={`text-2xl font-bold ${sensor.battery <= 20 ? "text-destructive" : sensor.battery <= 50 ? "text-warning" : "text-success"}`}>{sensor.battery}%</span>
          <div className="w-full h-2 rounded-full bg-muted mt-2 overflow-hidden">
            <div className={`h-full rounded-full ${sensor.battery <= 20 ? "bg-destructive" : sensor.battery <= 50 ? "bg-warning" : "bg-success"}`} style={{ width: `${sensor.battery}%` }} />
          </div>
        </div>
      </div>

      {/* Properties */}
      <div className="border border-border rounded-md divide-y divide-border text-xs">
        {[
          { label: "Zona", value: sensor.zone, icon: MapPin },
          { label: "Tipo", value: sensor.type, icon: ThermometerSun },
          { label: "Modelo", value: sensor.model, icon: Signal },
          { label: "Coordenadas", value: `${sensor.lat}, ${sensor.lng}`, icon: MapPin },
          { label: "Instalado em", value: sensor.installedAt, icon: Calendar },
        ].map(p => (
          <div key={p.label} className="flex items-center gap-3 px-3 py-2.5">
            <p.icon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="text-muted-foreground w-24">{p.label}</span>
            <span className="text-foreground font-medium">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
