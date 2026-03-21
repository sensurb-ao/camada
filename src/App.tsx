import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Login from "./pages/Login.tsx";
import SelecionarPerfil from "./pages/SelecionarPerfil.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import RotasPage from "./pages/Rotas.tsx";
import CamioesPage from "./pages/Camioes.tsx";
import EquipasPage from "./pages/Equipas.tsx";
import RecolhasPage from "./pages/Recolhas.tsx";
import ZonasPage from "./pages/Zonas.tsx";
import IncidentesPage from "./pages/Incidentes.tsx";
import RelatoriosPage from "./pages/Relatorios.tsx";
import ConfiguracoesPage from "./pages/Configuracoes.tsx";
import SensoresPage from "./pages/Sensores.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SelecionarPerfil />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Index />} />
          <Route path="/sensores" element={<SensoresPage />} />
          <Route path="/rotas" element={<RotasPage />} />
          <Route path="/camioes" element={<CamioesPage />} />
          <Route path="/equipas" element={<EquipasPage />} />
          <Route path="/recolhas" element={<RecolhasPage />} />
          <Route path="/zonas" element={<ZonasPage />} />
          <Route path="/incidentes" element={<IncidentesPage />} />
          <Route path="/relatorios" element={<RelatoriosPage />} />
          <Route path="/configuracoes" element={<ConfiguracoesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
