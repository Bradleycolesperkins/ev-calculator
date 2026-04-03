import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  suffix?: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, suffix, prefix, error, hint, className = "", id, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-text-secondary uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-text-muted text-sm select-none pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full bg-surface-2 border rounded-xl text-text-primary text-sm
            placeholder:text-text-muted
            focus:outline-none focus:ring-1 focus:border-accent focus:ring-accent/30
            transition-all duration-150
            ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/30" : "border-border"}
            ${prefix ? "pl-7" : "pl-3"}
            ${suffix ? "pr-12" : "pr-3"}
            py-2.5
            ${className}
          `}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 text-text-muted text-sm select-none pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  );
});
