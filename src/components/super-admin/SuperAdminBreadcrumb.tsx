import { useLocation } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const routeLabels: Record<string, string> = {
  "/super-admin": "Visão Geral",
  "/super-admin/tenants": "Entidades",
  "/super-admin/utilizadores": "Utilizadores",
  "/super-admin/auditoria": "Logs de Auditoria",
  "/super-admin/planos": "Planos e Contratos",
  "/super-admin/configuracoes": "Configurações",
  "/super-admin/cobranca": "Cobrança",
  "/super-admin/entidades": "Gestão de Entidades",
};

export function SuperAdminBreadcrumb() {
  const { pathname } = useLocation();
  const currentLabel = routeLabels[pathname] ?? "Página";

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/super-admin" className="text-xs">
            Super Admin
          </BreadcrumbLink>
        </BreadcrumbItem>
        {pathname !== "/super-admin" && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-xs">{currentLabel}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
