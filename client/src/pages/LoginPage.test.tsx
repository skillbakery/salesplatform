import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LoginPage from './LoginPage.tsx';
import { renderWithProviders } from '../test/renderWithProviders.tsx';

// Exercise the actual auth service and API envelope; replace only HTTP transport.
function respond(status: number, body: unknown) {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), {
    status, headers: { 'Content-Type': 'application/json' },
  })));
}
afterEach(() => vi.unstubAllGlobals());

describe('LoginPage', () => {
  it('shows the server message when sign-in fails', async () => {
    respond(401, { success: false, error: { message: 'Email or password is incorrect.' } });
    renderWithProviders(<LoginPage />, { route: '/login' });
    await userEvent.type(screen.getByLabelText('Email'), 'admin@salesplatform.example');
    await userEvent.type(screen.getByLabelText('Password'), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: /^sign in$/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Email or password is incorrect.');
    expect(localStorage.getItem('salesPlatform.token')).toBeNull();
  });

  it('stores the token after a successful sign-in', async () => {
    respond(200, { success: true, data: {
      token: 'header.payload.signature',
      user: { id: 1, name: 'Avery Admin', email: 'admin@salesplatform.example', role: 'admin' },
    } });
    renderWithProviders(<LoginPage />, { route: '/login' });
    await userEvent.type(screen.getByLabelText('Email'), 'admin@salesplatform.example');
    await userEvent.type(screen.getByLabelText('Password'), 'Admin123!');
    await userEvent.click(screen.getByRole('button', { name: /^sign in$/i }));
    await vi.waitFor(() => expect(localStorage.getItem('salesPlatform.token')).toBe('header.payload.signature'));
  });
});
