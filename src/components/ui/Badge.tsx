/**
 * Badge — Atomic UI Component
 *
 * Supports all 5 approved cohort status badges (DESIGN_SYSTEM §3.2)
 * and a generic category pill for content labeling.
 *
 * Cohort Status Badges per FRD §8.2:
 *   open         → Registration Open (Emerald/Green)
 *   coming-soon  → Coming Soon (Amber/Yellow)
 *   closed       → Registration Closed (Rose/Red)
 *   ongoing      → Ongoing (Blue)
 *   completed    → Completed (Muted Slate)
 *   category     → Generic category pill (Blue tint)
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type BadgeVariant =
  | "open"
  | "coming-soon"
  | "closed"
  | "ongoing"
  | "completed"
  | "category";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

// ---------------------------------------------------------------------------
// Variant Map — exact values from DESIGN_SYSTEM.md §3.2
// ---------------------------------------------------------------------------

const variantClasses: Record<BadgeVariant, string> = {
  /** Registration Open — Emerald green */
  open: "bg-emerald-100 text-emerald-800 border border-emerald-300",

  /** Coming Soon — Amber yellow */
  "coming-soon": "bg-amber-100 text-amber-800 border border-amber-300",

  /** Registration Closed — Rose red */
  closed: "bg-rose-100 text-rose-800 border border-rose-300",

  /** Ongoing — Blue */
  ongoing: "bg-blue-100 text-blue-800 border border-blue-300",

  /** Completed — Muted Slate */
  completed: "bg-slate-100 text-slate-700 border border-slate-300",

  /** Category Pill — Brand blue tint for content labels */
  category: "bg-[#EEF2FF] text-[#0A117B] border border-blue-200",
};

// ---------------------------------------------------------------------------
// Status Label Map — human-readable display text for each cohort status
// ---------------------------------------------------------------------------

export const COHORT_STATUS_LABELS: Record<
  Exclude<BadgeVariant, "category">,
  string
> = {
  open: "Registration Open",
  "coming-soon": "Coming Soon",
  closed: "Registration Closed",
  ongoing: "Ongoing",
  completed: "Completed",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "category", className = "", children, ...props }, ref) => {
    const baseClasses = [
      "inline-flex items-center gap-1",
      "text-xs font-medium",
      "px-2.5 py-0.5 rounded-full",
      "whitespace-nowrap",
      variantClasses[variant],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span ref={ref} className={baseClasses} {...props}>
        {/* Status indicator dot for cohort badges */}
        {variant !== "category" && (
          <span
            aria-hidden="true"
            className={[
              "w-1.5 h-1.5 rounded-full inline-block",
              variant === "open" ? "bg-emerald-500" : "",
              variant === "coming-soon" ? "bg-amber-500" : "",
              variant === "closed" ? "bg-rose-500" : "",
              variant === "ongoing" ? "bg-blue-500" : "",
              variant === "completed" ? "bg-slate-400" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
