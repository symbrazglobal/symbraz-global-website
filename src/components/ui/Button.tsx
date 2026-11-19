/**
 * Button — Atomic UI Component
 *
 * Variants: primary | secondary | outline | ghost
 * Sizes: sm | md | lg
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.1
 * Brand Colors: #F66207 (Orange Primary), #0A117B (Blue Secondary)
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders as a full-width block button */
  fullWidth?: boolean;
  /** Optional Lucide icon to render before the label */
  leftIcon?: React.ReactNode;
  /** Optional Lucide icon to render after the label */
  rightIcon?: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Variant & Size Maps
// ---------------------------------------------------------------------------

const variantClasses: Record<ButtonVariant, string> = {
  /**
   * Primary (Brand Orange) — FRD §3.2, DESIGN_SYSTEM §3.1
   * Background: #F66207 | Hover: #DF5404 | Text: #FFFFFF
   * Shadow: 0 4px 14px 0 rgba(246, 98, 7, 0.35)
   */
  primary: [
    "bg-[#F66207] text-white",
    "hover:bg-[#DF5404]",
    "shadow-[0_4px_14px_0_rgba(246,98,7,0.35)]",
    "hover:shadow-[0_6px_20px_0_rgba(246,98,7,0.45)]",
    "focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2",
    "disabled:bg-[#F66207]/50 disabled:shadow-none disabled:cursor-not-allowed",
  ].join(" "),

  /**
   * Secondary (Corporate Blue) — FRD §3.2, DESIGN_SYSTEM §3.1
   * Background: #0A117B | Hover: #080E64 | Text: #FFFFFF
   */
  secondary: [
    "bg-[#0A117B] text-white",
    "hover:bg-[#080E64]",
    "focus-visible:ring-2 focus-visible:ring-[#0A117B] focus-visible:ring-offset-2",
    "disabled:bg-[#0A117B]/50 disabled:cursor-not-allowed",
  ].join(" "),

  /**
   * Outline (Tertiary) — FRD §3.2, DESIGN_SYSTEM §3.1
   * Border: 1.5px solid #0A117B | Text: #0A117B | Hover: #EEF2FF fill
   */
  outline: [
    "border border-[#0A117B] text-[#0A117B] bg-transparent",
    "hover:bg-[#EEF2FF]",
    "focus-visible:ring-2 focus-visible:ring-[#0A117B] focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),

  /**
   * Ghost — Transparent, no border. Used for subtle actions.
   */
  ghost: [
    "text-[#0A117B] bg-transparent",
    "hover:bg-[#EEF2FF]",
    "focus-visible:ring-2 focus-visible:ring-[#0A117B] focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm font-medium rounded-lg",
  md: "px-6 py-3 text-base font-semibold rounded-lg",
  lg: "px-8 py-4 text-base font-semibold rounded-lg",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      "inline-flex items-center justify-center gap-2",
      "font-semibold",
      "transition-all duration-200 ease-in-out",
      "cursor-pointer select-none",
      "focus-visible:outline-none",
      fullWidth ? "w-full" : "",
      variantClasses[variant],
      sizeClasses[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} className={baseClasses} {...props}>
        {leftIcon && (
          <span className="shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span className="shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

// ---------------------------------------------------------------------------
// Link Button — renders an <a> element with button styling
// Use for navigation CTAs (href-based actions)
// ---------------------------------------------------------------------------

export interface LinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const LinkButton = React.forwardRef<HTMLAnchorElement, LinkButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      "inline-flex items-center justify-center gap-2",
      "font-semibold",
      "transition-all duration-200 ease-in-out",
      "cursor-pointer select-none no-underline",
      "focus-visible:outline-none",
      fullWidth ? "w-full" : "",
      variantClasses[variant],
      sizeClasses[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <a ref={ref} className={baseClasses} {...props}>
        {leftIcon && (
          <span className="shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span className="shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </a>
    );
  }
);

LinkButton.displayName = "LinkButton";

export { Button, LinkButton };
