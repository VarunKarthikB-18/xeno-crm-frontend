import { apiClient } from '@/lib/api-client';
import type { AuthLoginResponse, AuthUser, LoginCredentials } from '@/types/auth';

export async function login(credentials: LoginCredentials) {
  const { data } = await apiClient.post<AuthLoginResponse>('/auth/login', credentials);
  return data;
}

export async function fetchMe() {
  const { data } = await apiClient.get<AuthUser>('/auth/me');
  return data;
}