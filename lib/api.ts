// frontend/lib/api.ts
import { useAuthStore } from '@/stores/authStore';

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const { token } = useAuthStore.getState();
  const finaURL = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`

  console.log('[apiFetch] finaURL:', finaURL); // 👈 Debug
  console.log('[apiFetch] Endpoint:', endpoint); // 👈 Debug
  console.log('[apiFetch] Token exists?', !!token); // 👈 Debug


  const headers = new Headers({
    'Content-Type': 'application/json',
    ...options.headers,
  });

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }


  const res = await fetch(finaURL, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || `API Error: ${res.status}`);
  }

  // Handle 204 No Content
  if (res.status === 204) {
    return {} as T;
  }

  return res.json();
}