import { request } from './apiClient.ts';
import type { User } from '../types/models.ts';

export interface AuthResult {
  user: User;
  token: string;
}

export function login(email: string, password: string): Promise<AuthResult> {
  return request<AuthResult>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
}

export function getCurrentUser(): Promise<User> {
  return request<User>('/auth/me');
}

export function register(name: string, email: string, password: string): Promise<AuthResult> {
  return request<AuthResult>('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
}
