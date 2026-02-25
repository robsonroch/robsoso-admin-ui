import { createContext, useCallback, useMemo, useState } from "react";
import type { LoginRequest, TokenResponse } from "../../types/bff";
import { authClient } from "../api/authClient";
import { clearToken, getToken, isTokenExpired, setToken } from "./tokenStorage";
import { registerLogoutHandler } from "./authEvents";

export type AuthContextValue = {
  token: TokenResponse | null;
  isAuthenticated: boolean;
  login: (payload: LoginRequest) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setTokenState] = useState<TokenResponse | null>(() =>
    getToken(),
  );

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
  }, []);

  const login = useCallback(async (payload: LoginRequest) => {
    const response = await authClient.login(payload);
    setToken(response);
    setTokenState(response);
  }, []);

  registerLogoutHandler(logout);

  const isAuthenticated = useMemo(() => {
    return token !== null && !isTokenExpired(token);
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      isAuthenticated,
      login,
      logout,
    }),
    [token, isAuthenticated, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
