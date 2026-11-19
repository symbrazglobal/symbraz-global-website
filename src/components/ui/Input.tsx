/**
 * Input — Atomic UI Component
 *
 * Styled text input with label, helper text, and error state.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.4
 * Height: 44px–48px | Border: 1px solid #E2E8F0
 * Focus ring: 2px solid #F66207 with ring-offset-2
 * Error border: #DC2626 with red helper text
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  /** Whether this field is required — shows asterisk on label */
  required?: boolean;
  /** ID for linking label to input (auto-generated if not provided) */
  id?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      required,
      id,
      className = "",
      type = "text",
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hasError = Boolean(errorMessage);

    const inputClasses = [
      "block w-full h-12 px-4",
      "text-[#0F172A] text-base",
      "bg-white",
      "border rounded-lg",
      "transition-colors duration-150",
      "placeholder:text-[#94A3B8]",
      "focus:outline-none focus:ring-2 focus:ring-offset-1",
      hasError
        ? "border-[#DC2626] focus:ring-[#DC2626]"
        : "border-[#E2E8F0] focus:ring-[#F66207] focus:border-transparent",
      "disabled:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-60",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[#0F172A]"
          >
            {label}
            {required && (
              <span className="text-[#F66207] ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={
            hasError
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={inputClasses}
          {...props}
        />

        {hasError && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="text-xs text-[#DC2626] font-medium"
          >
            {errorMessage}
          </p>
        )}

        {!hasError && helperText && (
          <p id={`${inputId}-helper`} className="text-xs text-[#475569]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
