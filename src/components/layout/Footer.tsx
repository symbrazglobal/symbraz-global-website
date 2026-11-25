/**
 * Footer — Global Site Footer
 *
 * 4-column layout per FRD §6.2:
 *   Column 1: Brand (logo, tagline, copy, address, contact)
 *   Column 2: Quick Links
 *   Column 3: Engagement & Products
 *   Column 4: Legal
 *
 * Social media icons (LinkedIn, Instagram, X, Facebook) rendered as
 * inline SVG for zero external dependency. All URLs sourced from
 * constants.ts — never hardcoded in this component.
 *
 * FRD §6.2 | DESIGN_SYSTEM §4 | GEMINI.md §2
 */

import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import {
  BRAND,
  CONTACT,
  LOGO,
  EXTERNAL_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_ENGAGEMENT_LINKS,
  FOOTER_LEGAL_LINKS,
} from '@/lib/constants';

// ---------------------------------------------------------------------------
// Social Icon SVGs (inline — no external icon font dependency)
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
// Footer Component
// ---------------------------------------------------------------------------

export function Footer() {
  return (
    <footer className="bg-[#060A4A] text-white" aria-label="Site footer">

      {/* ── Main 4-Column Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo — the same official asset as the Header, shown unfiltered with its
                original blue/orange colours. The logo's blue "C" would be near-invisible
                on dark navy, so it sits on a white plate instead of being inverted. */}
            <Link
              href="/"
              aria-label="Symbraz Global — Home"
              className="inline-block mb-5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060A4A]"
            >
              <span className="inline-flex items-center rounded-lg bg-white px-3.5 py-2.5">
                <Image
                  src={LOGO.SRC}
                  alt={LOGO.ALT}
                  width={LOGO.WIDTH}
                  height={LOGO.HEIGHT}
                  className="h-10 w-auto"
                />
              </span>
            </Link>

            <p className="text-base font-semibold text-white mb-0.5">
              {BRAND.TAGLINE}
            </p>
            <p className="text-sm text-slate-400 mb-4">
              {BRAND.SUPPORTING_MESSAGE}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Symbraz Global provides practical technology training and corporate capacity development designed to help individuals and organisations build relevant digital capabilities.
            </p>

            {/* Address */}
            <address className="not-italic space-y-2 text-sm text-slate-400">
              <p>{CONTACT.ADDRESS}</p>
              <p>
                <a
                  href={`tel:${CONTACT.PHONE}`}
                  className="hover:text-white transition-colors"
                  aria-label={`Call us at ${CONTACT.PHONE_DISPLAY}`}
                >
                  {CONTACT.PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a
                  href={EXTERNAL_LINKS.WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  aria-label={`Chat with us on WhatsApp at ${CONTACT.PHONE_DISPLAY} (opens in new tab)`}
                >
                  <MessageCircle size={14} className="shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {CONTACT.PHONE_DISPLAY}</span>
                </a>
              </p>
              <p>
                <a
                  href={CONTACT.EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label={`Email us at ${CONTACT.EMAIL} (opens in a new tab)`}
                >
                  {CONTACT.EMAIL}
                </a>
              </p>
            </address>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Engagement & Products */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_ENGAGEMENT_LINKS.map((link) => (
                <li key={link.href} className="flex items-center gap-2">
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                  {'isComingSoon' in link && link.isComingSoon && (
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-300 bg-amber-900/40 px-1.5 py-0.5 rounded-full border border-amber-700/50 leading-none flex-shrink-0">
                      Soon
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Legal & Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5 mb-8" role="list">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Follow Us
            </h3>
            <div className="flex items-center gap-2" role="list" aria-label="Social media links">
              <a
                href={EXTERNAL_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Symbraz Global on LinkedIn (opens in new tab)"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207]"
                role="listitem"
              >
                <LinkedInIcon />
              </a>
              <a
                href={EXTERNAL_LINKS.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Symbraz Global on Instagram (opens in new tab)"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207]"
                role="listitem"
              >
                <InstagramIcon />
              </a>
              <a
                href={EXTERNAL_LINKS.TWITTER_X}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Symbraz Global on X (formerly Twitter) (opens in new tab)"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207]"
                role="listitem"
              >
                <XIcon />
              </a>
              <a
                href={EXTERNAL_LINKS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Symbraz Global on Facebook (opens in new tab)"
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207]"
                role="listitem"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Copyright Bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            Copyright &copy; {BRAND.COPYRIGHT_YEAR} {BRAND.NAME}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            {BRAND.DOMAIN}
          </p>
        </div>
      </div>
    </footer>
  );
}
