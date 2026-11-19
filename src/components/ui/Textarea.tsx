/**
 * Textarea — Atomic UI Component
 *
 * Styled multi-line text input with label, helper text, and error state.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.4
 * Border: 1px solid #E2E8F0 | Radius: 8px (rounded-lg)
 * Focus ring: 2px solid #F66207 with ring-offset-1
 * Error border: #DC2626 with red helper text
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  /** Whether this field is required — shows asterisk on label */
  required?: boolean;
  /** ID for linking label to textarea (auto-generated if not provided) */
  id?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      required,
      id,
      className = "",
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const hasError = Boolean(errorMessage);

    const textareaClasses = [
      "block w-full p-4",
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
      "resize-y",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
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

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={
            hasError
              ? `${textareaId}-error`
              : helperText
                ? `${textareaId}-helper`
                : undefined
          }
          className={textareaClasses}
          {...props}
        />

        {hasError && (
          <p
            id={`${textareaId}-error`}
            role="alert"
            className="text-xs text-[#DC2626] font-medium"
          >
            {errorMessage}
          </p>
        )}

        {!hasError && helperText && (
          <p id={`${textareaId}-helper`} className="text-xs text-[#475569]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
