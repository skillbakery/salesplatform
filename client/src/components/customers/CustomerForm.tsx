import { useState, type ChangeEvent, type FormEvent } from 'react';
import { validateCustomer, type FieldErrors } from '../../utils/validateCustomer.ts';
import { useCustomers } from '../../hooks/useCustomers.ts';
import { ApiError } from '../../services/apiClient.ts';
import { Alert, Button, FormField } from '../ui/index.ts';
import type { Customer, CustomerInput } from '../../types/models.ts';

export const EMPTY_CUSTOMER: CustomerInput = { name: '', email: '', phone: '', company: '', status: 'active' };

const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

interface CustomerFormProps {
  initialValues?: CustomerInput | Customer;
  onDone?: () => void;
  onCancel?: () => void;
}

function CustomerForm({ initialValues = EMPTY_CUSTOMER, onDone, onCancel }: CustomerFormProps) {
  const { addCustomer, updateCustomer, isSaving } = useCustomers();
  const [values, setValues] = useState<CustomerInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const editingId: number | null = 'id' in initialValues ? initialValues.id : null;

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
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
      // The server is the final authority: show its field messages beside the inputs
      // (e.g. 409 "This email is already in use.") and its summary above the form.
      if (error instanceof ApiError && error.fieldErrors) {
        setErrors(error.fieldErrors as FieldErrors);
      }
      setSaveError(error instanceof Error ? error.message : 'Saving failed.');
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form className="customer-form" onSubmit={handleSubmit} noValidate aria-label="Customer form">
      {errorCount > 0 && (
        <Alert type="error">Please fix {errorCount} field{errorCount > 1 ? 's' : ''} before saving.</Alert>
      )}
      {saveError && <Alert type="error">Could not save: {saveError}</Alert>}
      <FormField label="Name" name="name" value={values.name} error={errors.name} onChange={handleChange} />
      <FormField label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={handleChange} />
      <FormField label="Phone" name="phone" value={values.phone} error={errors.phone} onChange={handleChange} />
      <FormField label="Company" name="company" value={values.company} onChange={handleChange} />
      <FormField label="Status" name="status" value={values.status} onChange={handleChange} options={STATUS_OPTIONS} />
      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={isSaving}>
          {isSaving ? 'Saving...' : editingId !== null ? 'Save changes' : 'Add customer'}
        </Button>
        {onCancel && <Button onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}

export default CustomerForm;
