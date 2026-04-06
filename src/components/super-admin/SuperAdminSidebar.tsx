import {
  LayoutDashboard,
  Building2,
  Users,
  ScrollText,
  CreditCard,
  Settings,
  Shield,
  Receipt,
  LogOut,
  ArrowLeftRight,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const mainNav = [
  { title: "Visão Geral", url: "/super-admin", icon: LayoutDashboard },
  { title: "Entidades", url: "/super-admin/tenants", icon: Building2 },
  { title: "Utilizadores", url: "/super-admin/utilizadores", icon: Users },
];

const systemNav = [
  { title: "Cobrança", url: "/super-admin/cobranca", icon: Receipt },
  { title: "Logs de Auditoria", url: "/super-admin/auditoria", icon: ScrollText },
  { title: "Planos e Contratos", url: "/super-admin/planos", icon: CreditCard },
  { title: "Configurações", url: "/super-admin/configuracoes", icon: Settings },
];

export function SuperAdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { logout, user, setRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const switchToProfile = (profile: "admin" | "employee") => {
    setRole(profile);
    // Simulate login for the selected profile
    const mockEmail = profile === "admin" ? "admin@empresa.ao" : "func@empresa.ao";
    // We need to use the login function from auth
    navigate(profile === "admin" ? "/dashboard" : "/monitoramento");
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <Shield className="h-4.5 w-4.5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div>
              <span className="text-sm font-semibold text-sidebar-primary tracking-tight">Sensurb</span>
              <span className="block text-[10px] text-sidebar-muted leading-none mt-0.5">Super Admin</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupLabel>Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/super-admin"}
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

        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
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
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3 space-y-2">
        {/* Profile Switcher */}
        {!collapsed && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 h-8 justify-start">
                <ArrowLeftRight className="h-3.5 w-3.5" /> Alternar Perfil
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => switchToProfile("admin")} className="text-xs gap-2">
                <Building2 className="h-3.5 w-3.5" /> Admin Empresa
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchToProfile("employee")} className="text-xs gap-2">
                <Users className="h-3.5 w-3.5" /> Funcionário
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {!collapsed && user && (
          <div className="flex items-center gap-2 px-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-[10px] font-bold shrink-0">
              SA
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
