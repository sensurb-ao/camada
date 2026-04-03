import { Outlet } from "react-router-dom";
import { EmployeeSidebar } from "@/components/employee/EmployeeSidebar";
import { SystemPulseBar } from "@/components/dashboard/SystemPulseBar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function EmployeeLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <EmployeeSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <SystemPulseBar />
          <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}