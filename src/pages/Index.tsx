import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { OperationalStatus } from "@/components/dashboard/OperationalStatus";
import { OperationalMap } from "@/components/dashboard/OperationalMap";
import { TeamPerformance } from "@/components/dashboard/TeamPerformance";
import { FleetStatus } from "@/components/dashboard/FleetStatus";
import { IncidentsPanel } from "@/components/dashboard/IncidentsPanel";
import { AnalyticsPanel } from "@/components/dashboard/AnalyticsPanel";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
            {/* Level 1 — Situação Operacional */}
            <OperationalStatus />

            {/* Center: Map + Action Feed */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2">
                <OperationalMap />
              </div>
              <div className="space-y-4">
                <IncidentsPanel />
                <InsightsPanel />
              </div>
            </div>

            {/* Level 2 — Performance + Fleet */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              <div className="xl:col-span-2">
                <TeamPerformance />
              </div>
              <FleetStatus />
            </div>

            {/* Level 3 — Analytics */}
            <AnalyticsPanel />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
