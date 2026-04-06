import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { UserRole, UserProfile } from "@/types/auth";

interface AuthContextValue {
  user: UserProfile | null;
  role: UserRole | null;
  setRole: (role: UserRole) => void;
  login: (email: string, password: string) => void;
  loginAs: (role: UserRole, email?: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [role, setRoleState] = useState<UserRole | null>(null);

  const roleProfiles: Record<UserRole, Omit<UserProfile, "id" | "email">> = {
    super_admin: {
      name: "Super Admin",
      role: "super_admin",
    },
    admin: {
      name: "Admin Empresa",
      role: "admin",
      tenantId: "tenant-001",
      tenantName: "LuandaLimpa, Lda.",
    },
    employee: {
      name: "Funcionário Operacional",
      role: "employee",
      tenantId: "tenant-001",
      tenantName: "LuandaLimpa, Lda.",
    },
  };

  const setRole = useCallback((newRole: UserRole) => {
    setRoleState(newRole);
  }, []);

  const login = useCallback(
    (email: string, _password: string) => {
      if (!role) return;
      const profile: UserProfile = {
        id: crypto.randomUUID(),
        email,
        ...roleProfiles[role],
      };
      setUser(profile);
    },
    [role],
  );

  const loginAs = useCallback((targetRole: UserRole, email?: string) => {
    setRoleState(targetRole);
    const profile: UserProfile = {
      id: crypto.randomUUID(),
      email: email || `${targetRole}@sensurb.ao`,
      ...roleProfiles[targetRole],
    };
    setUser(profile);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRoleState(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        setRole,
        login,
        loginAs,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
