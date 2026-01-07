import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { User } from "@/store/demoStore";
import { loginWithEmail, signupUser, type SignupInput } from "@/store/demoStore";

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: User };
  signup: (input: SignupInput) => { ok: boolean; error?: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string) => {
    const result = loginWithEmail(email, password);
    if (result.ok) {
      setUser(result.user);
      return { ok: true as const, user: result.user };
    }
    return { ok: false as const, error: result.error };
  }, []);

  const signup = useCallback((input: SignupInput) => {
    const result = signupUser(input);
    if (result.ok) {
      setUser(result.user);
      return { ok: true as const };
    }
    return { ok: false as const, error: result.error };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
    }),
    [user, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
