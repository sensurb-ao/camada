import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";

import SelecionarPerfil from "./pages/SelecionarPerfil";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Admin (Tenant) pages
import AdminLayout from "./layouts/AdminLayout";
import Index from "./pages/Index";
import RotasPage from "./pages/Rotas";
import CamioesPage from "./pages/Camioes";
import EquipasPage from "./pages/Equipas";
import RecolhasPage from "./pages/Recolhas";
import ZonasPage from "./pages/Zonas";
import IncidentesPage from "./pages/Incidentes";
import RelatoriosPage from "./pages/Relatorios";
import ConfiguracoesPage from "./pages/Configuracoes";
import SensoresPage from "./pages/Sensores";
import EmployeeLayout from "./layouts/EmployeeLayout";
import EmployeeDashboard from "./pages/EmployeeDashboard";

// Super Admin pages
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
            {/* Public */}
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

            {/* Admin (Tenant) */}
            <Route path="/dashboard" element={<AdminLayout />}>
              <Route index element={<Index />} />
            </Route>

            {/* Employee */}
            <Route path="/monitoramento" element={<EmployeeLayout />}>
              <Route index element={<EmployeeDashboard />} />
            </Route>

            <Route path="/sensores" element={<AdminLayout />}>
              <Route index element={<SensoresPage />} />
            </Route>
            <Route path="/rotas" element={<AdminLayout />}>
              <Route index element={<RotasPage />} />
            </Route>
            <Route path="/camioes" element={<AdminLayout />}>
              <Route index element={<CamioesPage />} />
            </Route>
            <Route path="/equipas" element={<AdminLayout />}>
              <Route index element={<EquipasPage />} />
            </Route>
            <Route path="/recolhas" element={<AdminLayout />}>
              <Route index element={<RecolhasPage />} />
            </Route>
            <Route path="/zonas" element={<AdminLayout />}>
              <Route index element={<ZonasPage />} />
            </Route>
            <Route path="/incidentes" element={<AdminLayout />}>
              <Route index element={<IncidentesPage />} />
            </Route>
            <Route path="/relatorios" element={<AdminLayout />}>
              <Route index element={<RelatoriosPage />} />
            </Route>
            <Route path="/configuracoes" element={<AdminLayout />}>
              <Route index element={<ConfiguracoesPage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
