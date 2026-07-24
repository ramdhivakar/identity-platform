import { apiClient } from '@/lib/api';

export interface LoginRequest {
  email: string;

  password: string;
}

export interface LoginResponse {
  token: string;

  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export function login(data: LoginRequest) {
  return apiClient<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
