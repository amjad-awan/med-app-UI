import { InputHTMLAttributes, SelectHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, className = "", id, ...rest }, ref) => {
    return (
      <label className="block">
        {label && (
          <span className="mb-1.5 block text-xs font-medium text-slate">
            {label}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={`w-full rounded-chip border border-line bg-paper-raised px-3 py-2 text-sm text-ink placeholder:text-slate/60 focus-visible:border-teal ${className}`}
          {...rest}
        />
        {hint && <span className="mt-1 block text-[11px] text-slate">{hint}</span>}
      </label>
    );
  }
);
Input.displayName = "Input";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, className = "", children, ...rest }, ref) => {
    return (
      <label className="block">
        {label && (
          <span className="mb-1.5 block text-xs font-medium text-slate">
            {label}
          </span>
        )}
        <select
          ref={ref}
          className={`w-full rounded-chip border border-line bg-paper-raised px-3 py-2 text-sm text-ink focus-visible:border-teal ${className}`}
          {...rest}
        >
          {children}
        </select>
      </label>
    );
  }
);
Select.displayName = "Select";
