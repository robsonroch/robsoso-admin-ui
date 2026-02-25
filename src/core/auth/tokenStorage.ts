import type { TokenResponse } from "../../types/bff";

const ACCESS_TOKEN_KEY = "robsso.accessToken";
const REFRESH_TOKEN_KEY = "robsso.refreshToken";
const EXPIRES_AT_KEY = "robsso.expiresAt";

let inMemoryToken: TokenResponse | null = null;

export const setToken = (token: TokenResponse) => {
  inMemoryToken = token;
  const expiresAt = Date.now() + token.expiresIn * 1000;
  localStorage.setItem(ACCESS_TOKEN_KEY, token.accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, token.refreshToken);
  localStorage.setItem(EXPIRES_AT_KEY, String(expiresAt));
};

export const getToken = (): TokenResponse | null => {
  if (inMemoryToken) {
    return inMemoryToken;
  }
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  const expiresAtRaw = localStorage.getItem(EXPIRES_AT_KEY);
  const expiresAt = expiresAtRaw ? Number(expiresAtRaw) : 0;
  if (!accessToken || !refreshToken || !expiresAt) {
    return null;
  }
  const expiresIn = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  const token: TokenResponse = {
    accessToken,
    refreshToken,
    expiresIn,
    tokenType: "Bearer",
  };
  inMemoryToken = token;
  return token;
};

export const clearToken = () => {
  inMemoryToken = null;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(EXPIRES_AT_KEY);
};

export const isTokenExpired = (token: TokenResponse | null) => {
  if (!token) return true;
  return token.expiresIn <= 0;
};
