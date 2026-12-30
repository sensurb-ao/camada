import {
  LayoutDashboard,
  Route,
  Truck,
  Users,
  PackageCheck,
  MapPin,
  AlertTriangle,
  FileBarChart,
  Settings,
  Signal,
  TrendingUp,
  CreditCard,
  Bell,
  LogOut,
  ArrowLeftRight,
  Building2,
  Shield,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const operacoes = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Sensores", url: "/dashboard/sensores", icon: Signal },
  { title: "Rotas", url: "/dashboard/rotas", icon: Route },
  { title: "Camiões", url: "/dashboard/camioes", icon: Truck },
  { title: "Equipas", url: "/dashboard/equipas", icon: Users },
  { title: "Recolhas", url: "/dashboard/recolhas", icon: PackageCheck },
  { title: "Zonas", url: "/dashboard/zonas", icon: MapPin },
  { title: "Incidentes", url: "/dashboard/incidentes", icon: AlertTriangle },
];

const gestao = [
  { title: "Colaboradores", url: "/dashboard/colaboradores", icon: Users },
  { title: "Performance", url: "/dashboard/performance", icon: TrendingUp },
  { title: "Relatórios", url: "/dashboard/relatorios", icon: FileBarChart },
  { title: "Notificações", url: "/dashboard/notificacoes", icon: Bell },
  { title: "Pagamento", url: "/dashboard/pagamento", icon: CreditCard },
  { title: "Configurações", url: "/dashboard/configuracoes", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { logout, user, loginAs } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const switchToProfile = (profile: "super_admin" | "employee") => {
    loginAs(profile);
    navigate(profile === "super_admin" ? "/super-admin" : "/monitoramento");
  };

  const renderGroup = (items: typeof operacoes, label: string) => (
    <SidebarGroup>
      {!collapsed && <SidebarGroupLabel className="text-[10px] uppercase tracking-wider text-sidebar-muted px-3">{label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <NavLink
                  to={item.url}
                  end={item.url === "/dashboard"}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white p-0.5 shadow-sm">
            <img src="/logo.png" alt="Sensurb" className="h-full w-full object-contain" />
          </div>
          {!collapsed && (
            <div>
              <span className="text-sm font-semibold text-sidebar-primary tracking-tight">Sensurb</span>
              <span className="block text-[10px] text-sidebar-muted leading-none mt-0.5">Gestão de Resíduos</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        {renderGroup(operacoes, "Operações")}
        {renderGroup(gestao, "Gestão")}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3 space-y-2">
        {!collapsed && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-8 justify-start">
                <ArrowLeftRight className="h-3.5 w-3.5" /> Alternar Perfil
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => switchToProfile("super_admin")} className="text-xs gap-2">
                <Shield className="h-3.5 w-3.5" /> Super Admin
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchToProfile("employee")} className="text-xs gap-2">
                <Users className="h-3.5 w-3.5" /> Funcionário
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {!collapsed && user && (
          <div className="flex items-center gap-2 mb-2 px-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold shrink-0">
              {user.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-sidebar-foreground truncate">{user.name}</p>
              <p className="text-[9px] text-sidebar-muted truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 w-full px-3 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Terminar Sessão</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
