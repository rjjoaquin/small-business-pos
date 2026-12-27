import { useId, type InputHTMLAttributes } from "react";
import { ErrorIcon } from "@/components/icons";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, id, ...inputProps }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const supportingId = `${inputId}-supporting`;

  return (
    <div className="text-field" data-error={error ? "" : undefined}>
      <input
        {...inputProps}
        id={inputId}
        placeholder=" "
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? supportingId : undefined}
      />
      <label htmlFor={inputId}>{label}</label>
      {error ? <ErrorIcon className="text-field-trailing-icon" /> : null}
      {error ? (
        <p id={supportingId} role="alert" className="text-field-supporting">
          {error}
        </p>
      ) : null}
    </div>
  );
}
