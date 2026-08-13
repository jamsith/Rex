import { getAccessToken } from '../auth/keycloak';
import type { Recommendation, RecommendationInput } from '../types/recommendation';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getAccessToken();
  const headers = new Headers(options.headers);

  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function listRecommendations(): Promise<Recommendation[]> {
  return request<Recommendation[]>('/api/recommendations');
}

export function getRecommendation(id: string): Promise<Recommendation> {
  return request<Recommendation>(`/api/recommendations/${id}`);
}

export function createRecommendation(input: RecommendationInput): Promise<Recommendation> {
  return request<Recommendation>('/api/recommendations', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updateRecommendation(id: string, input: RecommendationInput): Promise<Recommendation> {
  return request<Recommendation>(`/api/recommendations/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export function deleteRecommendation(id: string): Promise<void> {
  return request<void>(`/api/recommendations/${id}`, {
    method: 'DELETE',
  });
}
