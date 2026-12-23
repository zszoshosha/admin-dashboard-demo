"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getRole,
  roleHasPermission,
  type Permission,
  type Role,
  type RoleId,
} from "@/lib/permissions";

interface DashboardState {
  role: Role;
  setRoleId: (id: RoleId) => void;
  /** True when the current role may perform the given action in the UI. */
  can: (permission: Permission) => boolean;
  dark: boolean;
  toggleDark: () => void;
}

const DashboardContext = createContext<DashboardState | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [roleId, setRoleId] = useState<RoleId>("admin");
  const [dark, setDark] = useState(false);

  // Restore the saved theme once on mount (demo: localStorage only).
  useEffect(() => {
    const saved = window.localStorage.getItem("dashboard-demo-theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("dashboard-demo-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleDark = useCallback(() => setDark((value) => !value), []);
  const can = useCallback(
    (permission: Permission) => roleHasPermission(roleId, permission),
    [roleId],
  );

  const value = useMemo<DashboardState>(
    () => ({ role: getRole(roleId), setRoleId, can, dark, toggleDark }),
    [roleId, can, dark, toggleDark],
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard(): DashboardState {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used inside <DashboardProvider>");
  }
  return context;
}
