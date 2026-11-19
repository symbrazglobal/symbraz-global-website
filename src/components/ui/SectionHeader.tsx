/**
 * SectionHeader — UI Component
 *
 * Consistent header block for content sections, featuring optional eyebrow
 * badge/label, primary H2 title, and descriptive subtitle.
 *
 * Design Spec: docs/DESIGN_SYSTEM.md §2 & §4
 * Section H2: 32px–38px, Bold (700)
 * Eyebrow: Uppercase tracking-wider or pill badge
 * Description: 16px–18px, Regular (400), Slate Muted
 */

import * as React from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SectionHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Small category label or badge text above title */
  eyebrow?: string;
  /** Primary section title (rendered as H2) */
  title: string;
  /** Descriptive explanatory copy below title */
  description?: string;
  /** Text alignment */
  align?: "left" | "center";
  /** Renders inverted colors for dark/blue section backgrounds */
  inverted?: boolean;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    {
      eyebrow,
      title,
      description,
      align = "center",
      inverted = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const isCentered = align === "center";

    return (
      <div
        ref={ref}
        className={[
          "max-w-3xl",
          isCentered ? "mx-auto text-center" : "text-left",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {eyebrow && (
          <span
            className={[
              "inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3",
              inverted
                ? "bg-white/10 text-[#FFF7ED] border border-white/20"
                : "bg-[#FFF7ED] text-[#F66207] border border-orange-200",
            ].join(" ")}
          >
            {eyebrow}
          </span>
        )}

        <h2
          className={[
            "text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight",
            inverted ? "text-white" : "text-[#0A117B]",
          ].join(" ")}
        >
          {title}
        </h2>

        {description && (
          <p
            className={[
              "mt-4 text-base sm:text-lg leading-relaxed",
              inverted ? "text-slate-200" : "text-[#475569]",
            ].join(" ")}
          >
            {description}
          </p>
        )}
      </div>
    );
  }
);

SectionHeader.displayName = "SectionHeader";

export { SectionHeader };
