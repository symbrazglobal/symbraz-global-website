/**
 * Card — Atomic UI Component
 *
 * Flexible card container with optional sub-components:
 *   <Card>          → Outer container
 *   <CardHeader>    → Top section (title area)
 *   <CardBody>      → Main content area
 *   <CardFooter>    → Bottom action area
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §3.3
 * Surface: #FFFFFF | Border: 1px solid #E2E8F0 | Radius: 12px
 * Hover elevation: 0 10px 25px -5px rgba(10, 17, 123, 0.08)
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Card Root
// ---------------------------------------------------------------------------

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds an orange or blue top-accent line to highlighted cards */
  accent?: "orange" | "blue" | "none";
  /** Enables smooth hover elevation effect */
  hoverable?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { accent = "none", hoverable = false, className = "", children, ...props },
    ref
  ) => {
    const baseClasses = [
      "bg-white border border-[#E2E8F0] rounded-xl",
      "shadow-[0_1px_3px_rgba(0,0,0,0.05)]",
      hoverable
        ? "transition-shadow duration-300 hover:shadow-[0_10px_25px_-5px_rgba(10,17,123,0.08)] hover:-translate-y-0.5"
        : "",
      accent === "orange" ? "border-t-[3px] border-t-[#F66207]" : "",
      accent === "blue" ? "border-t-[3px] border-t-[#0A117B]" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={baseClasses} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

// ---------------------------------------------------------------------------
// CardHeader
// ---------------------------------------------------------------------------

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className = "", children, ...props }, ref) => (
    <div
      ref={ref}
      className={["px-6 pt-6 pb-0", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  )
);

CardHeader.displayName = "CardHeader";

// ---------------------------------------------------------------------------
// CardBody
// ---------------------------------------------------------------------------

export type CardBodyProps = React.HTMLAttributes<HTMLDivElement>;

const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className = "", children, ...props }, ref) => (
    <div
      ref={ref}
      className={["px-6 py-6", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  )
);

CardBody.displayName = "CardBody";

// ---------------------------------------------------------------------------
// CardFooter
// ---------------------------------------------------------------------------

export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className = "", children, ...props }, ref) => (
    <div
      ref={ref}
      className={[
        "px-6 pb-6 pt-0 flex items-center gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  )
);

CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardBody, CardFooter };
