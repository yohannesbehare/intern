import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { STORAGE_KEYS } from "@/lib/constants";
import { findMockUser } from "@/lib/mock-auth";
import { AuthContext } from "@/context/auth-context-value";
import type { AuthContextValue, AuthUser, LoginCredentials } from "@/types/auth";

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.authUser);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const [isLoading, setIsLoading] = useState(false);

  // Keep multiple tabs in sync (e.g. logout in one tab logs out the rest).
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEYS.authUser) {
        setUser(readStoredUser());
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      // Simulated network latency. Replace this block with:
      //   const { user, token } = await apiFetch<LoginResponse>("/auth/login", {
      //     method: "POST", body: credentials, skipAuth: true,
      //   });
      await new Promise((resolve) => setTimeout(resolve, 600));
      const matched = findMockUser(credentials.username, credentials.password);
      if (!matched) {
        throw new Error("Invalid username or password.");
      }
      localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(matched));
      localStorage.setItem(STORAGE_KEYS.authToken, `mock-token-${matched.id}`);
      setUser(matched);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.authUser);
    localStorage.removeItem(STORAGE_KEYS.authToken);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
