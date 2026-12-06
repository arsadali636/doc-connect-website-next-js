import axios, { AxiosError, type AxiosInstance } from 'axios';
import { siteConfig } from '@/lib/config';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: siteConfig.apiBaseUrl,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        // Safe error handling — no sensitive data exposed
        const message =
          (error.response?.data as Record<string, unknown>)?.detail ||
          error.message ||
          'An error occurred';
        return Promise.reject(new Error(String(message)));
      }
    );
  }

  async get<T>(path: string, params?: Record<string, unknown>): Promise<T> {
    const response = await this.client.get<T>(path, { params });
    return response.data;
  }

  async post<T>(path: string, body?: unknown): Promise<T> {
    const response = await this.client.post<T>(path, body);
    return response.data;
  }
}

export const apiClient = new ApiClient();
