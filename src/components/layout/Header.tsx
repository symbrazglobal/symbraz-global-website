"use client";

/**
 * Header — Global Site Navigation
 *
 * Concise, uncluttered navigation per user requirements & FRD §6.1:
 *   - Logo: Clickable and links to homepage ("/") without a redundant "Home" nav link.
 *   - Desktop Navigation (5 top-level items + CTA):
 *       1. About (Direct link)
 *       2. What We Do (Dropdown: Services, Technology Training, Corporate Training)
 *       3. Get Involved (Dropdown: Become a Mentor, Strategic Partnerships, Foundation, Orbit, Careers)
 *       4. Insights (Direct link)
 *       5. Contact (Direct link)
 *       6. Explore Training (Compact, balanced CTA button on one line)
 *   - Accessible Dropdown Behavior (disclosure-navigation pattern):
 *       - Open on click, Escape to close (focus returns to the trigger), click outside
 *         or Tabbing out of the group to close, close on destination select.
 *       - ARIA: button with aria-expanded + aria-controls; panel is a plain list of
 *         links with aria-current on the active page. role="menu"/"menuitem" are NOT
 *         used because they would promise arrow-key menu behaviour we don't implement.
 *   - Mobile Drawer:
 *       - Expandable accordion groups matching the new structure.
 *       - Full accessibility and touch-first usability.
 *       - Preserves all communication channels (WhatsApp, Email) and official social profiles.
 *
 * FRD §6.1 | INFORMATION_ARCHITECTURE §2.1 & §2.2 | DESIGN_SYSTEM §3.1
 */

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Mail,
} from "lucide-react";
import {
  HEADER_NAV,
  isNavGroup,
  EXTERNAL_LINKS,
  CONTACT,
  LOGO,
} from "@/lib/constants";

// ---------------------------------------------------------------------------
// Social Icon SVGs (inline — zero external dependencies, matching Footer)
// ---------------------------------------------------------------------------

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.738l7.726-8.84L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const groupSlug = (label: string) => label.toLowerCase().replace(/\s+/g, "-");

// ---------------------------------------------------------------------------
// Header Component
// ---------------------------------------------------------------------------

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobileGroups, setExpandedMobileGroups] = useState<string[]>([
    "What We Do",
    "Get Involved",
  ]);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Scroll detection for dynamic elevation shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdown and drawer when pathname changes
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    hamburgerRef.current?.focus();
  }, []);

  // Toggle expandable groups in mobile drawer
  const toggleMobileGroup = (label: string) => {
    setExpandedMobileGroups((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  // Close desktop dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation & Escape key listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) {
          // Return focus to the trigger so keyboard users don't lose their place
          document
            .getElementById(`nav-group-${groupSlug(openDropdown)}`)
            ?.focus();
          setOpenDropdown(null);
        }
        if (mobileOpen) {
          closeMobile();
        }
      }

      // Keyboard only: close an open dropdown once Tab moves focus out of its group.
      // (Deliberately not an onBlur handler — Safari/Firefox on macOS don't focus
      // buttons on click, which would close the panel before a link click lands.)
      if (e.key === "Tab" && openDropdown) {
        const group = document.getElementById(
          `nav-group-${groupSlug(openDropdown)}`
        )?.parentElement;
        window.setTimeout(() => {
          if (group && !group.contains(document.activeElement)) {
            setOpenDropdown(null);
          }
        }, 0);
      }

      // Trap focus inside mobile drawer when open
      if (mobileOpen && e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openDropdown, mobileOpen, closeMobile]);

  // Focus drawer close button upon opening
  useEffect(() => {
    if (mobileOpen) {
      closeButtonRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <>
      {/* ── Accessible Skip to Main Content Link (WCAG 2.1 AA) ── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0A117B] focus:text-white focus:font-semibold focus:text-sm focus:rounded-md focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#F66207] focus:ring-offset-2"
      >
        Skip to main content
      </a>

      <header
        className={[
          "sticky top-0 z-50 bg-white border-b border-[#E2E8F0]",
          "transition-shadow duration-300",
          scrolled ? "shadow-md" : "shadow-none",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* ── Brand Logo (Clickable, links to "/") ── */}
            <Link
              href="/"
              aria-label="Symbraz Global - Return to homepage"
              className="flex-shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2"
            >
              <Image
                src={LOGO.SRC}
                alt={LOGO.ALT}
                width={LOGO.WIDTH}
                height={LOGO.HEIGHT}
                priority
                className="h-10 w-auto"
              />
            </Link>

            {/* ── Desktop Navigation (Grouped & Spacious) ── */}
            <nav
              ref={navRef}
              className="hidden lg:flex items-center gap-1.5"
              aria-label="Primary navigation"
            >
              {HEADER_NAV.map((item) => {
                if (isNavGroup(item)) {
                  const isOpen = openDropdown === item.label;
                  const isChildActive = item.items.some(
                    (sub) => pathname === sub.href
                  );
                  const groupId = `nav-group-${groupSlug(item.label)}`;
                  const dropdownId = `dropdown-${groupSlug(item.label)}`;

                  return (
                    <div key={item.label} className="relative">
                      <button
                        type="button"
                        id={groupId}
                        aria-expanded={isOpen}
                        aria-controls={dropdownId}
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : item.label)
                        }
                        className={[
                          "inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 cursor-pointer select-none",
                          isChildActive || isOpen
                            ? "text-[#F66207] bg-[#FFF7ED] font-semibold"
                            : "text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                        ].join(" ")}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={14}
                          className={[
                            "transition-transform duration-200 shrink-0",
                            isOpen
                              ? "rotate-180 text-[#F66207]"
                              : "text-[#64748B]",
                          ].join(" ")}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Dropdown Menu Panel */}
                      {isOpen && (
                        <ul
                          id={dropdownId}
                          aria-labelledby={groupId}
                          className="absolute left-0 top-full mt-1.5 w-64 rounded-xl bg-white p-1.5 shadow-xl border border-[#E2E8F0] z-50 list-none m-0"
                        >
                          {item.items.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  aria-current={isSubActive ? "page" : undefined}
                                  onClick={() => setOpenDropdown(null)}
                                  className={[
                                    "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150",
                                    isSubActive
                                      ? "text-[#F66207] bg-[#FFF7ED] font-semibold"
                                      : "text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                                  ].join(" ")}
                                >
                                  <span>{sub.label}</span>
                                  {sub.isComingSoon && (
                                    <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-full border border-amber-200 leading-none">
                                      Soon
                                    </span>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                }

                // Direct Navigation Links (About, Insights, Contact)
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150",
                      isActive
                        ? "text-[#F66207] bg-[#FFF7ED] font-semibold"
                        : "text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* ── Desktop CTA (Single-line, balanced width & height) ── */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/training"
                className="inline-flex items-center justify-center px-4.5 py-2 text-sm font-semibold text-white bg-[#F66207] rounded-lg hover:bg-[#DF5404] transition-all duration-150 shadow-sm whitespace-nowrap leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2"
              >
                Explore Training
              </Link>
            </div>

            {/* ── Mobile & Tablet Hamburger Button (< 1024px) ── */}
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-1"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Mobile Navigation Drawer ── */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
              onClick={closeMobile}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <div
              ref={drawerRef}
              id="mobile-nav-drawer"
              className="absolute right-0 top-0 h-full w-84 max-w-[90vw] bg-white shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] flex-shrink-0">
                <Image
                  src={LOGO.SRC}
                  alt={LOGO.ALT}
                  width={LOGO.WIDTH}
                  height={LOGO.HEIGHT}
                  className="h-9 w-auto"
                />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-md text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207]"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links (Scrollable with Expandable Accordions) */}
              <nav
                className="flex-1 overflow-y-auto py-3 px-3 space-y-1"
                aria-label="Mobile navigation"
              >
                <ul className="space-y-1" role="list">
                  {HEADER_NAV.map((item) => {
                    if (isNavGroup(item)) {
                      const isExpanded = expandedMobileGroups.includes(
                        item.label
                      );
                      const isChildActive = item.items.some(
                        (sub) => pathname === sub.href
                      );

                      return (
                        <li key={item.label} className="rounded-lg overflow-hidden">
                          {/* Accordion Group Trigger */}
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleMobileGroup(item.label)}
                            className={[
                              "flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer",
                              isChildActive
                                ? "text-[#F66207] bg-[#FFF7ED]"
                                : "text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                            ].join(" ")}
                          >
                            <span className="font-semibold">{item.label}</span>
                            <ChevronDown
                              size={16}
                              className={[
                                "transition-transform duration-200 shrink-0",
                                isExpanded
                                  ? "rotate-180 text-[#F66207]"
                                  : "text-[#64748B]",
                              ].join(" ")}
                              aria-hidden="true"
                            />
                          </button>

                          {/* Accordion Sub-items */}
                          {isExpanded && (
                            <ul
                              className="pl-3 pr-1 py-1 space-y-0.5 border-l-2 border-orange-200 ml-4 my-1"
                              role="list"
                            >
                              {item.items.map((sub) => {
                                const isSubActive = pathname === sub.href;
                                return (
                                  <li key={sub.href}>
                                    <Link
                                      href={sub.href}
                                      aria-current={
                                        isSubActive ? "page" : undefined
                                      }
                                      onClick={closeMobile}
                                      className={[
                                        "flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-150",
                                        isSubActive
                                          ? "text-[#F66207] bg-[#FFF7ED] font-semibold"
                                          : "text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                                      ].join(" ")}
                                    >
                                      <span>{sub.label}</span>
                                      {sub.isComingSoon ? (
                                        <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-full border border-amber-200 leading-none">
                                          Soon
                                        </span>
                                      ) : (
                                        <ChevronRight
                                          size={14}
                                          className={
                                            isSubActive
                                              ? "text-[#F66207]"
                                              : "text-[#CBD5E1]"
                                          }
                                          aria-hidden="true"
                                        />
                                      )}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    }

                    // Direct Links (About, Insights, Contact)
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={closeMobile}
                          className={[
                            "flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150",
                            isActive
                              ? "text-[#F66207] bg-[#FFF7ED] font-semibold"
                              : "text-[#0F172A] hover:text-[#0A117B] hover:bg-[#EEF2FF]",
                          ].join(" ")}
                        >
                          <span>{item.label}</span>
                          <ChevronRight
                            size={15}
                            className={
                              isActive ? "text-[#F66207]" : "text-[#CBD5E1]"
                            }
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Divider */}
                <div className="my-3 border-t border-[#E2E8F0]" />

                {/* Direct Communications (WhatsApp + Email) */}
                <div className="space-y-1">
                  <a
                    href={EXTERNAL_LINKS.WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat on WhatsApp at ${CONTACT.PHONE_DISPLAY} (opens in new tab)`}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                  >
                    <ExternalLink
                      size={15}
                      className="flex-shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {CONTACT.PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={CONTACT.EMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email us at ${CONTACT.EMAIL} (opens in a new tab)`}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                  >
                    <Mail
                      size={15}
                      className="flex-shrink-0 text-[#0A117B]"
                      aria-hidden="true"
                    />
                    <span>{CONTACT.EMAIL}</span>
                  </a>
                </div>

                {/* Official Social Media Channels */}
                <div className="pt-3 px-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-2.5">
                    Follow Symbraz Global
                  </p>
                  <div
                    className="flex items-center gap-2"
                    role="list"
                    aria-label="Official social media links"
                  >
                    <a
                      href={EXTERNAL_LINKS.LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Symbraz Global on LinkedIn (opens in new tab)"
                      className="p-2 rounded-full text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                      role="listitem"
                    >
                      <LinkedInIcon />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.INSTAGRAM}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Symbraz Global on Instagram (opens in new tab)"
                      className="p-2 rounded-full text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                      role="listitem"
                    >
                      <InstagramIcon />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.TWITTER_X}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Symbraz Global on X (opens in new tab)"
                      className="p-2 rounded-full text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                      role="listitem"
                    >
                      <XIcon />
                    </a>
                    <a
                      href={EXTERNAL_LINKS.FACEBOOK}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Symbraz Global on Facebook (opens in new tab)"
                      className="p-2 rounded-full text-[#475569] hover:text-[#0A117B] hover:bg-[#EEF2FF] transition-colors"
                      role="listitem"
                    >
                      <FacebookIcon />
                    </a>
                  </div>
                </div>
              </nav>

              {/* Drawer Bottom Action CTA */}
              <div className="p-4 border-t border-[#E2E8F0] flex-shrink-0">
                <Link
                  href="/training"
                  onClick={closeMobile}
                  className="flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-white bg-[#F66207] rounded-lg hover:bg-[#DF5404] transition-colors duration-150 shadow-[0_4px_14px_0_rgba(246,98,7,0.30)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2"
                >
                  Explore Training
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
