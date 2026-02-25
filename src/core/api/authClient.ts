import type { LoginRequest, TokenResponse } from "../../types/bff";
import { createHttpClient } from "./http";

const authBaseUrl = import.meta.env.VITE_AUTH_BASE_URL ?? "";
const mockLogin = import.meta.env.VITE_AUTH_MOCK === "true";

const client = createHttpClient(authBaseUrl);

export const authClient = {
  async login(payload: LoginRequest): Promise<TokenResponse> {
    if (mockLogin) {
      return {
        accessToken: `mock-${payload.username}`,
        refreshToken: `mock-refresh-${payload.username}`,
        expiresIn: 3600,
        tokenType: "Bearer",
      };
    }
    const { data } = await client.post<TokenResponse>("/auth/login", payload);
    return data;
  },
};
