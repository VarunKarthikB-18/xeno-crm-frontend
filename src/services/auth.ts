import { api } from '@/lib/api';
import type { AuthLoginResponse, AuthUser, LoginCredentials } from '@/types/auth';

export async function login(credentials: LoginCredentials) {
  const { data } = await api.post<AuthLoginResponse>('/auth/login', credentials);
  return data;
}

export async function fetchMe() {
  const { data } = await api.get<AuthUser>('/auth/me');
  return data;
}