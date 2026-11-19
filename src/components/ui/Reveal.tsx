"use client";

/**
 * Reveal — lightweight scroll-triggered entrance animation
 *
 * Wrap any element (or use `as="li"` / `as="div"` to BE the element) to give it a
 * gentle fade-and-rise the first time it scrolls into view.
 *
 * Progressive enhancement — content is never hidden by default:
 *   - The server renders plain, fully visible markup (no hidden state in HTML).
 *   - Only after hydration, and only if the element is BELOW the fold, does this
 *     component mark it `data-reveal="hidden"`; an IntersectionObserver then flips
 *     it to `"shown"` once, which plays the CSS keyframes in globals.css (§4).
 *   - No JavaScript, no IntersectionObserver, or `prefers-reduced-motion: reduce`
 *     => the element is simply left visible, with no animation.
 *   - Elements already in view on load are not animated (no flash on first paint).
 *
 * Only `opacity` and `transform` are animated (no layout shift) and movement is
 * vertical only (no horizontal overflow). Each element animates once.
 *
 * Note: the keyframes use `transform`, while Tailwind v4 hover effects such as
 * `hover:-translate-y-0.5` use the separate `translate` property, so they don't clash.
 */

import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

// ---------------------------------------------------------------------------
// Shared observer (one for the whole page; created lazily on the client)
// ---------------------------------------------------------------------------

type RevealCallback = () => void;
const callbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Reveal when visible, or when it has already been scrolled past
          // (a fast scroll/jump can skip the intersecting state entirely).
          const scrolledPast = entry.boundingClientRect.top < 0;
          if (entry.isIntersecting || scrolledPast) {
            callbacks.get(entry.target)?.();
            callbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
  }
  return sharedObserver;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export interface RevealProps {
  children: ReactNode;
  /** Element to render. Use "li" when revealing list items. */
  as?: "div" | "li";
  /** Extra delay in ms before this element animates (use small values; max ~400). */
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  // Callback ref typed for the common base type: assignable to both the <div> and
  // <li> ref types (a plain RefObject<HTMLElement> is not, since `as` is a union).
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);
  const Tag = as;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Opt-outs: leave the server-rendered content visible and static.
    if (el.dataset.reveal === "shown") return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Already on screen (or above it) at load: don't animate, no flash.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.reveal = "hidden";
    callbacks.set(el, () => {
      el.dataset.reveal = "shown";
    });
    const observer = getObserver();
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      callbacks.delete(el);
      // If unmounted/re-run while still hidden, make sure nothing stays invisible.
      if (el.dataset.reveal === "hidden") delete el.dataset.reveal;
    };
  }, []);

  const style = delay
    ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag ref={setRef} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </Tag>
  );
}
