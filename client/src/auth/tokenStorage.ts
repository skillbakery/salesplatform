// Where the signed token lives between page loads. localStorage survives a
// refresh; any script on the page can read it, which is why the API must still
// verify every token and why the app must never render untrusted HTML.
const TOKEN_KEY = 'salesPlatform.token';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

// Fired when the API rejects our token, so the auth provider can sign out.
export const AUTH_EXPIRED_EVENT = 'auth:expired';
