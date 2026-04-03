import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";

// Shared pages
import SelecionarPerfil from "./pages/SelecionarPerfil";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Admin (Tenant) layout + pages
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminSensores from "./pages/admin/Sensores";
import AdminRotas from "./pages/admin/Rotas";
import AdminCamioes from "./pages/admin/Camioes";
import AdminEquipas from "./pages/admin/Equipas";
import AdminRecolhas from "./pages/admin/Recolhas";
import AdminZonas from "./pages/admin/Zonas";
import AdminIncidentes from "./pages/admin/Incidentes";
import AdminRelatorios from "./pages/admin/Relatorios";
import AdminConfiguracoes from "./pages/admin/Configuracoes";
import AdminColaboradores from "./pages/admin/Colaboradores";

// Employee layout + pages
import EmployeeLayout from "./layouts/EmployeeLayout";
import EmployeeDashboard from "./pages/employee/Dashboard";

// Super Admin layout + pages
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import SuperAdminDashboard from "./pages/super-admin/Dashboard";
import TenantsPage from "./pages/super-admin/Tenants";
import UsersPage from "./pages/super-admin/Users";
import AuditLogsPage from "./pages/super-admin/AuditLogs";
import PlansPage from "./pages/super-admin/Plans";
import SuperAdminSettings from "./pages/super-admin/Settings";
import BillingPage from "./pages/super-admin/Billing";
import EntitiesPage from "./pages/super-admin/Entities";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public / Shared */}
            <Route path="/" element={<SelecionarPerfil />} />
            <Route path="/login" element={<Login />} />

            {/* Super Admin */}
            <Route path="/super-admin" element={<SuperAdminLayout />}>
              <Route index element={<SuperAdminDashboard />} />
              <Route path="tenants" element={<TenantsPage />} />
              <Route path="utilizadores" element={<UsersPage />} />
              <Route path="auditoria" element={<AuditLogsPage />} />
              <Route path="planos" element={<PlansPage />} />
              <Route path="configuracoes" element={<SuperAdminSettings />} />
              <Route path="cobranca" element={<BillingPage />} />
              <Route path="entidades" element={<EntitiesPage />} />
            </Route>

            {/* Admin (Tenant / Empresa) */}
            <Route path="/dashboard" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
            </Route>
            <Route path="/colaboradores" element={<AdminLayout />}>
              <Route index element={<AdminColaboradores />} />
            </Route>
            <Route path="/sensores" element={<AdminLayout />}>
              <Route index element={<AdminSensores />} />
            </Route>
            <Route path="/rotas" element={<AdminLayout />}>
              <Route index element={<AdminRotas />} />
            </Route>
            <Route path="/camioes" element={<AdminLayout />}>
              <Route index element={<AdminCamioes />} />
            </Route>
            <Route path="/equipas" element={<AdminLayout />}>
              <Route index element={<AdminEquipas />} />
            </Route>
            <Route path="/recolhas" element={<AdminLayout />}>
              <Route index element={<AdminRecolhas />} />
            </Route>
            <Route path="/zonas" element={<AdminLayout />}>
              <Route index element={<AdminZonas />} />
            </Route>
            <Route path="/incidentes" element={<AdminLayout />}>
              <Route index element={<AdminIncidentes />} />
            </Route>
            <Route path="/relatorios" element={<AdminLayout />}>
              <Route index element={<AdminRelatorios />} />
            </Route>
            <Route path="/configuracoes" element={<AdminLayout />}>
              <Route index element={<AdminConfiguracoes />} />
            </Route>

            {/* Employee */}
            <Route path="/monitoramento" element={<EmployeeLayout />}>
              <Route index element={<EmployeeDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
