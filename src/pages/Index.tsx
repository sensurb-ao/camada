import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { StatusGauges } from "@/components/dashboard/StatusGauges";
import { ContainerMap } from "@/components/dashboard/ContainerMap";
import { CollectionPriorities } from "@/components/dashboard/CollectionPriorities";
import { WasteAnalytics } from "@/components/dashboard/WasteAnalytics";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4">
            {/* Camada 1 — Status Geral com Gauges */}
            <StatusGauges />

            {/* Camada 2 — Mapa + Alertas */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="lg:col-span-2">
                <ContainerMap />
              </div>
              <AlertsFeed />
            </div>

            {/* Camada 3 — Prioridades + Análise */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="lg:col-span-2">
                <CollectionPriorities />
              </div>
              <WasteAnalytics />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
