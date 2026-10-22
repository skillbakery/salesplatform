// One place that knows where the API lives and how to talk to it.
// The base URL comes from the environment so it can change per machine or deployment.
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

// An error that carries the HTTP status, so callers can react to 404 vs 500.
export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

// Shared request helper: sends JSON, parses JSON, and throws on any non-2xx reply.
export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });

  if (response.status === 204) {
    return undefined as T; // No Content - nothing to parse
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body === 'object' && 'message' in body ? String(body.message) : response.statusText;
    throw new ApiError(message || 'Request failed', response.status, body);
  }

  return body as T;
}
