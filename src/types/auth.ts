export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
  [key: string]: unknown;
}

export interface AuthLoginResponse {
  token?: string;
  access_token?: string;
  user?: AuthUser;
  [key: string]: unknown;
}
