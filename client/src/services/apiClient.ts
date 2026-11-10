// One place that knows where the API lives and how to talk to it.
export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

export type FieldErrorMap = Record<string, string>;

// An error that carries the HTTP status (0 = the server could not be reached)
// and, for validation failures, one message per field.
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

// The envelope every server reply uses (Lab 12).
type Envelope<T> =
  | { success: true; data: T }
  | { success: false; error: { message: string; details?: FieldErrorMap } };

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch {
    // fetch only rejects when no HTTP reply arrived: server down, wrong URL, CORS refusal.
    throw new ApiError('Cannot reach the server. Check that the API is running.', 0);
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

  return body.data; // unwrap the envelope - callers get the data itself
}
