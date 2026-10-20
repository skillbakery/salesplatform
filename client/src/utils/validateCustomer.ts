import type { CustomerInput } from '../types/models.ts';

// The error map: one optional message per field that can fail.
export type FieldErrors = Partial<Record<'name' | 'email' | 'phone', string>>;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\d{10}$/;

export function validateCustomer(values: CustomerInput): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, for example name@company.com.';
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Phone must be exactly 10 digits, with no spaces or symbols.';
  }

  return errors;
}
