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
  Recycle,
  Signal,
  TrendingUp,
  CreditCard,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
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
  { title: "Pagamento", url: "/dashboard/pagamento", icon: CreditCard },
  { title: "Configurações", url: "/dashboard/configuracoes", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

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
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-success">
            <Recycle className="h-4.5 w-4.5 text-success-foreground" />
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
    </Sidebar>
  );
}
