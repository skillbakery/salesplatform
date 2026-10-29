import type { ChangeEvent } from 'react';

interface Option {
  value: string;
  label: string;
}

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  error?: string;
  type?: 'text' | 'email' | 'number' | 'password' | 'search';
  options?: Option[];
}

// A labelled input - or a select when options are given - with its error underneath.
function FormField({ label, name, value, onChange, error, type = 'text', options }: FormFieldProps) {
  const errorId = `${name}-error`;
  return (
    <label className="field">
      {label}
      {options ? (
        <select name={name} value={value} onChange={onChange}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error && <span id={errorId} className="field__error">{error}</span>}
    </label>
  );
}

export default FormField;
