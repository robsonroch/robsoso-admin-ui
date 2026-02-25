import axios from "axios";
import { getToken } from "../auth/tokenStorage";
import { triggerLogout } from "../auth/authEvents";

export const createHttpClient = (baseURL: string) => {
  const client = axios.create({ baseURL });

  client.interceptors.request.use((config) => {
    const token = getToken();
    if (token?.accessToken) {
      config.headers.Authorization = `Bearer ${token.accessToken}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error?.response?.status === 401) {
        triggerLogout();
      }
      return Promise.reject(error);
    },
  );

  return client;
};
