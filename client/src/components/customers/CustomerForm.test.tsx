import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import CustomerForm from './CustomerForm.tsx';
import { renderWithProviders } from '../../test/renderWithProviders.tsx';

describe('CustomerForm', () => {
  it('shows a required-field error when submitted empty', async () => {
    renderWithProviders(<CustomerForm />);
    await userEvent.click(screen.getByRole('button', { name: /add customer/i }));
    expect(screen.getByText('Name is required.')).toBeInTheDocument();
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
  });

  it('rejects a malformed email', async () => {
    renderWithProviders(<CustomerForm />);
    await userEvent.type(screen.getByLabelText('Name'), 'Test User');
    await userEvent.type(screen.getByLabelText('Email'), 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: /add customer/i }));
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
  });
});
