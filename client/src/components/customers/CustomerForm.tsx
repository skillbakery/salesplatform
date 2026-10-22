import { useState, type ChangeEvent, type FormEvent } from 'react';
import { validateCustomer, type FieldErrors } from '../../utils/validateCustomer.ts';
import { useCustomers } from '../../hooks/useCustomers.ts';
import type { Customer, CustomerInput } from '../../types/models.ts';

export const EMPTY_CUSTOMER: CustomerInput = { name: '', email: '', phone: '', company: '', status: 'active' };

interface CustomerFormProps {
  initialValues?: CustomerInput | Customer;
  onDone?: () => void;
  onCancel?: () => void;
}

type FieldChange = ChangeEvent<HTMLInputElement | HTMLSelectElement>;

function CustomerForm({ initialValues = EMPTY_CUSTOMER, onDone, onCancel }: CustomerFormProps) {
  const { addCustomer, updateCustomer, isSaving } = useCustomers();
  const [values, setValues] = useState<CustomerInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const editingId: number | null = 'id' in initialValues ? initialValues.id : null;

  function handleChange(event: FieldChange) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateCustomer(values);
    setErrors(found);
    setSaveError(null);
    if (Object.keys(found).length > 0) return;
    const clean: CustomerInput = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    };
    try {
      if (editingId !== null) await updateCustomer(editingId, clean);
      else await addCustomer(clean);
      setValues(EMPTY_CUSTOMER);
      onDone?.();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Saving failed.');
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form className="customer-form" onSubmit={handleSubmit} noValidate>
      <h2>{editingId !== null ? 'Edit customer' : 'New customer'}</h2>
      {errorCount > 0 && (
        <p className="alert alert--error" role="alert">
          Please fix {errorCount} field{errorCount > 1 ? 's' : ''} before saving.
        </p>
      )}
      {saveError && <p className="alert alert--error" role="alert">Could not save: {saveError}</p>}
      <Field label="Name" name="name" value={values.name} error={errors.name} onChange={handleChange} />
      <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={handleChange} />
      <Field label="Phone" name="phone" value={values.phone} error={errors.phone} onChange={handleChange} />
      <Field label="Company" name="company" value={values.company} onChange={handleChange} />
      <label className="field">
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
      <div className="form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : editingId !== null ? 'Save changes' : 'Add customer'}
        </button>
        {editingId !== null && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: keyof CustomerInput;
  type?: 'text' | 'email';
  value: string;
  error?: string;
  onChange: (event: FieldChange) => void;
}

function Field({ label, name, type = 'text', value, error, onChange }: FieldProps) {
  return (
    <label className="field">
      {label}
      <input name={name} type={type} value={value} onChange={onChange} aria-invalid={Boolean(error)} />
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}

export default CustomerForm;
