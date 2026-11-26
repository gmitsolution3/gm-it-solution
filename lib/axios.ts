import axios from "axios";
import { authClient } from "@/lib/auth-client";

const baseUrl =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_DEV_API_BASE_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(async (config) => {
  try {
    const { data: session } = await authClient.getSession();
    const token = session?.session?.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Proceed without Authorization header if session lookup fails
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return Promise.reject(error.response?.data ?? error);
    }

    return Promise.reject(error);
  },
);

export { axiosInstance };
