import { ActivitySquare, History, AlertTriangle, CalendarClock, RadioTower, Recycle } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Monitoramento", url: "/monitoramento", icon: ActivitySquare },
  { title: "Histórico de Recolhas", url: "/monitoramento/historico", icon: History },
  { title: "Registo de Incidentes", url: "/monitoramento/incidentes", icon: AlertTriangle },
  { title: "Turnos & Escalas", url: "/monitoramento/turnos", icon: CalendarClock },
];

export function EmployeeSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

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
              <span className="block text-[10px] text-sidebar-muted leading-none mt-0.5">
                Painel do Funcionário
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/monitoramento"}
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

        {!collapsed && (
          <div className="mx-3 mt-auto rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-3">
            <div className="flex items-center gap-2 text-sidebar-foreground">
              <RadioTower className="h-4 w-4 text-success" />
              <span className="text-xs font-medium">Vista de monitoramento</span>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-sidebar-muted">
              Acompanhe sensores, alertas críticos e o fluxo operacional.
            </p>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
