/**
 * Container — Layout Component
 *
 * Responsive layout container enforcing consistent horizontal padding
 * and maximum widths across all viewports.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §4
 * Max Width: 1280px (max-w-7xl mx-auto)
 * Horizontal Padding: px-4 (mobile), sm:px-6 (tablet), lg:px-8 (desktop)
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ContainerSize = "sm" | "md" | "lg" | "full";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  /** Renders as an alternate semantic element */
  as?: "div" | "section" | "article" | "main" | "header" | "footer";
}

// ---------------------------------------------------------------------------
// Size Map
// ---------------------------------------------------------------------------

const sizeClasses: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  full: "max-w-full",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = "lg", as: Component = "div", className = "", children, ...props }, ref) => {
    const containerClasses = [
      "w-full mx-auto",
      "px-4 sm:px-6 lg:px-8",
      sizeClasses[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <Component ref={ref} className={containerClasses} {...props}>
        {children}
      </Component>
    );
  }
);

Container.displayName = "Container";

export { Container };
