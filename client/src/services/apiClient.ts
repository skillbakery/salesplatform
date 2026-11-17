import { AUTH_EXPIRED_EVENT, clearToken, getToken } from '../auth/tokenStorage.ts';

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

export type FieldErrorMap = Record<string, string>;

export class ApiError extends Error {
  status: number;
  fieldErrors?: FieldErrorMap;

  constructor(message: string, status: number, fieldErrors?: FieldErrorMap) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

type Envelope<T> =
  | { success: true; data: T }
  | { success: false; error: { message: string; details?: FieldErrorMap } };

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        // Every request carries the token, so no page has to remember to add it.
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError('Cannot reach the server. Check that the API is running.', 0);
  }

  if (response.status === 401 && token) {
    // The token was rejected (expired or tampered with): forget it and sign out.
    clearToken();
    window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const body = (await response.json().catch(() => null)) as Envelope<T> | null;

  if (!response.ok || !body || body.success === false) {
    const message = body && body.success === false ? body.error.message : `Request failed (${response.status}).`;
    const details = body && body.success === false ? body.error.details : undefined;
    throw new ApiError(message, response.status, details);
  }

  return body.data;
}
