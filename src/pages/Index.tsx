import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { OperationalStatus } from "@/components/dashboard/OperationalStatus";
import { OperationalMap } from "@/components/dashboard/OperationalMap";
import { IncidentsPanel } from "@/components/dashboard/IncidentsPanel";
import { SensorMap } from "@/components/dashboard/SensorMap";
import { SensorStatusPanel } from "@/components/dashboard/SensorStatusPanel";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            {/* Nível 1 — Situação Operacional */}
            <OperationalStatus />

            {/* Mapa Operacional + Incidentes */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2">
                <OperationalMap />
              </div>
              <IncidentsPanel />
            </div>

            {/* Mapa de Sensores + Status */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2">
                <SensorMap />
              </div>
              <SensorStatusPanel />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
