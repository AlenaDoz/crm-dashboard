import type { User } from '../types';
import { apiFetch } from './client';

export async function loginRequest(email: string, password: string): Promise<User> {
  const users = await apiFetch<User[]>(`/users?email=${encodeURIComponent(email)}`);
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Неверный email или пароль');
  }
  const { password: _, ...safeUser } = user;
  return safeUser;
}
