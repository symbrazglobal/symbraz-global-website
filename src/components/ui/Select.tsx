/**
 * Select — Atomic UI Component
 *
 * Styled select dropdown with label, helper text, and error state.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.4
 * Height: 44px–48px (h-12) | Border: 1px solid #E2E8F0
 * Focus ring: 2px solid #F66207 with ring-offset-1
 * Error border: #DC2626 with red helper text
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  /** Whether this field is required — shows asterisk on label */
  required?: boolean;
  /** Options array (alternative to passing <option> children directly) */
  options?: SelectOption[];
  /** Placeholder option text shown when no value is selected */
  placeholder?: string;
  /** ID for linking label to select (auto-generated if not provided) */
  id?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      required,
      options,
      placeholder,
      id,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const hasError = Boolean(errorMessage);

    const selectClasses = [
      "block w-full h-12 px-4 pr-10",
      "text-[#0F172A] text-base",
      "bg-white",
      "border rounded-lg",
      "appearance-none",
      "transition-colors duration-150",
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
            htmlFor={selectId}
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

        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-required={required}
            aria-invalid={hasError}
            aria-describedby={
              hasError
                ? `${selectId}-error`
                : helperText
                  ? `${selectId}-helper`
                  : undefined
            }
            className={selectClasses}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options
              ? options.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.disabled}
                  >
                    {opt.label}
                  </option>
                ))
              : children}
          </select>

          {/* Custom SVG dropdown chevron */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#475569]"
          >
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {hasError && (
          <p
            id={`${selectId}-error`}
            role="alert"
            className="text-xs text-[#DC2626] font-medium"
          >
            {errorMessage}
          </p>
        )}

        {!hasError && helperText && (
          <p id={`${selectId}-helper`} className="text-xs text-[#475569]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };
