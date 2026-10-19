import { useState } from "react";
import { validateCustomer } from "../../utils/validateCustomer.js";

import { useCustomers } from "../../hooks/useCustomers.js";

export const EMPTY_CUSTOMER = {
  name: "",
  email: "",
  phone: "",
  company: "",
  status: "active",
};

// A controlled form: every input value lives in state and is written back on change.
function CustomerForm({ initialValues = EMPTY_CUSTOMER, onDone, onCancel }) {
  const { addCustomer, updateCustomer } = useCustomers();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(initialValues.id);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser's full-page form post
    const found = validateCustomer(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    const clean = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    };
    if (isEdit) updateCustomer(initialValues.id, clean);
    else addCustomer(clean);
    setValues(EMPTY_CUSTOMER);
    if (onDone) onDone();
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form className="customer-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEdit ? "Edit customer" : "New customer"}</h2>
      {errorCount > 0 && (
        <p className="alert alert--error" role="alert">
          Please fix {errorCount} field{errorCount > 1 ? "s" : ""} before
          saving.
        </p>
      )}
      <Field
        label="Name"
        name="name"
        value={values.name}
        error={errors.name}
        onChange={handleChange}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        value={values.email}
        error={errors.email}
        onChange={handleChange}
      />
      <Field
        label="Phone"
        name="phone"
        value={values.phone}
        error={errors.phone}
        onChange={handleChange}
      />
      <Field
        label="Company"
        name="company"
        value={values.company}
        onChange={handleChange}
      />
      <label className="field">
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
      <div className="form-actions">
        <button type="submit">
          {isEdit ? "Save changes" : "Add customer"}
        </button>
        {isEdit && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

// One labelled input with its own error message directly underneath.
function Field({ label, name, type = "text", value, error, onChange }) {
  return (
    <label className="field">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}

export default CustomerForm;
