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
import AdminPerformance from "./pages/admin/Performance";
import AdminPagamento from "./pages/admin/Pagamento";
import AdminNotificacoes from "./pages/admin/Notificacoes";

// Employee layout + pages
import EmployeeLayout from "./layouts/EmployeeLayout";
import EmployeeDashboard from "./pages/employee/Dashboard";
import EmployeeHistorico from "./pages/employee/Historico";
import EmployeeIncidentes from "./pages/employee/Incidentes";
import EmployeeTurnos from "./pages/employee/Turnos";
import EmployeeMapaContentores from "./pages/employee/MapaContentores";
import EmployeeChecklist from "./pages/employee/Checklist";
import EmployeePerfil from "./pages/employee/Perfil";

// Super Admin layout + pages
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import SuperAdminDashboard from "./pages/super-admin/Dashboard";
import TenantsPage from "./pages/super-admin/Tenants";
import UsersPage from "./pages/super-admin/Users";
import AuditLogsPage from "./pages/super-admin/AuditLogs";
import PlansPage from "./pages/super-admin/Plans";
import SuperAdminSettings from "./pages/super-admin/Settings";
import BillingPage from "./pages/super-admin/Billing";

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
            </Route>

            {/* Admin (Tenant / Empresa) - all under /dashboard/* */}
            <Route path="/dashboard" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="colaboradores" element={<AdminColaboradores />} />
              <Route path="sensores" element={<AdminSensores />} />
              <Route path="rotas" element={<AdminRotas />} />
              <Route path="camioes" element={<AdminCamioes />} />
              <Route path="equipas" element={<AdminEquipas />} />
              <Route path="recolhas" element={<AdminRecolhas />} />
              <Route path="zonas" element={<AdminZonas />} />
              <Route path="incidentes" element={<AdminIncidentes />} />
              <Route path="relatorios" element={<AdminRelatorios />} />
              <Route path="configuracoes" element={<AdminConfiguracoes />} />
              <Route path="performance" element={<AdminPerformance />} />
              <Route path="pagamento" element={<AdminPagamento />} />
              <Route path="notificacoes" element={<AdminNotificacoes />} />
            </Route>

            {/* Employee - all under /monitoramento/* */}
            <Route path="/monitoramento" element={<EmployeeLayout />}>
              <Route index element={<EmployeeDashboard />} />
              <Route path="mapa" element={<EmployeeMapaContentores />} />
              <Route path="checklist" element={<EmployeeChecklist />} />
              <Route path="historico" element={<EmployeeHistorico />} />
              <Route path="incidentes" element={<EmployeeIncidentes />} />
              <Route path="turnos" element={<EmployeeTurnos />} />
              <Route path="perfil" element={<EmployeePerfil />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
