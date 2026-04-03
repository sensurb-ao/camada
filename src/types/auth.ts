export type UserRole = "super_admin" | "admin" | "employee";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tenantId?: string;
  tenantName?: string;
}

export interface Tenant {
  id: string;
  name: string;
  status: "pendente" | "activo" | "suspenso" | "cancelado";
  plan: string;
  usersCount: number;
  sensorsCount: number;
  createdAt: string;
  adminEmail: string;
}

export interface TenantUser {
  id: string;
  name: string;
  email: string;
  role: "tenant_admin" | "gestor_operacoes" | "operador_campo" | "visualizador";
  tenantId: string;
  tenantName: string;
  status: "activo" | "inactivo";
  createdAt: string;
  lastLogin: string;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  target: string;
  timestamp: string;
  details: string;
}
