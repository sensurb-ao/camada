import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { UserRole, UserProfile } from "@/types/auth";

interface AuthContextValue {
  user: UserProfile | null;
  role: UserRole | null;
  setRole: (role: UserRole) => void;
  login: (email: string, password: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [role, setRoleState] = useState<UserRole | null>(null);

  const setRole = useCallback((newRole: UserRole) => {
    setRoleState(newRole);
  }, []);

  const login = useCallback(
    (email: string, _password: string) => {
      // Mock login — frontend only
      const profile: UserProfile = {
        id: crypto.randomUUID(),
        name: role === "super_admin" ? "Super Admin" : "Admin Empresa",
        email,
        role: role!,
        tenantId: role === "admin" ? "tenant-001" : undefined,
        tenantName: role === "admin" ? "LuandaLimpa, Lda." : undefined,
      };
      setUser(profile);
    },
    [role],
  );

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
