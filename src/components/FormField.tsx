import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  unit?: string;
};

export default function FormField({ id, label, error, hint, unit, ...inputProps }: Props) {
  const describedBy =
    [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>

      <div className="flex items-center gap-2">
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className="min-h-[44px] w-full rounded-lg border border-field-line bg-card px-3 text-main"
          {...inputProps}
        />
        {unit && <span className="shrink-0 text-sm text-muted">{unit}</span>}
      </div>

      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}