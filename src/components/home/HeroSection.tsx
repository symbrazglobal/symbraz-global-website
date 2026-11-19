/**
 * HeroSection — Homepage Section 1
 *
 * Implements FRD §7 Section 1 & docs/CONTENT_SPEC.md §1.1:
 *   - Super-title / Badge: "Sustainable Global Partnership"
 *   - Main Heading (H1): "Building Digital Capabilities for a Changing World"
 *   - Supporting Copy: Verbatim company statement per FRD §7.1
 *   - Triple CTAs:
 *       1. Primary (#F66207 Orange): "Explore Our Training" -> /training
 *       2. Secondary (#0A117B Blue): "Corporate Training" -> /corporate
 *       3. Tertiary (Outline): "About Symbraz" -> /about
 *   - Focus highlights: Practical Technology Education, Customised Corporate Training, Professional Collaboration
 *   - Light background with subtle ambient brand accents per supervisor directive
 */

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight, Briefcase, Info, CheckCircle2 } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FF]/40 via-white to-[#F8FAFC] pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-[#E2E8F0]"
    >
      {/* Decorative ambient background accents */}
      <div
        className="absolute top-0 right-1/4 -z-10 w-96 h-96 rounded-full bg-[#EEF2FF] blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/3 -z-10 w-80 h-80 rounded-full bg-[#FFF7ED] blur-3xl opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      <Container size="lg">
        <div className="max-w-4xl mx-auto text-center">
          {/* Super-title / Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#F66207] bg-[#FFF7ED] border border-orange-200/80 mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F66207]" aria-hidden="true" />
            {BRAND.TAGLINE.replace(/\.$/, "")}
          </div>

          {/* Main Heading (Display H1) */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0A117B] tracking-tight leading-[1.14] mb-6 font-heading"
          >
            Building Digital Capabilities for a Changing World
          </h1>

          {/* Supporting Paragraph */}
          {/* <p className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-3xl mx-auto mb-10">
            Symbraz Global provides practical technology training and corporate
            capacity development designed to help individuals and organisations
            build relevant digital capabilities. We connect people, knowledge
            and technology to create opportunities for professional development,
            organisational growth and sustainable impact.
          </p> */}
          <p className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-3xl mx-auto mb-10">
            Symbraz Global provides practical technology training and corporate
            capacity development to help individuals and organisations build
            relevant digital capabilities. We connect people, knowledge and
            technology to support professional growth, organisational
            development and sustainable impact.
          </p>

          {/* Triple CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            {/* Primary Action — Brand Orange */}
            <Link
              href="/training"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#F66207] rounded-lg shadow-[0_4px_14px_0_rgba(246,98,7,0.35)] hover:bg-[#DF5404] hover:shadow-[0_6px_20px_0_rgba(246,98,7,0.45)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F66207] focus-visible:ring-offset-2"
            >
              <span>Explore Our Training</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            {/* Secondary Action — Corporate Blue */}
            <Link
              href="/corporate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#0A117B] rounded-lg hover:bg-[#080E64] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A117B] focus-visible:ring-offset-2"
            >
              <Briefcase size={18} aria-hidden="true" className="text-white"/>
              <span className="text-white">Corporate Training</span>
            </Link>

            {/* Tertiary Action — Outline */}
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-[#0A117B] bg-transparent border border-[#0A117B] rounded-lg hover:bg-[#EEF2FF] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A117B] focus-visible:ring-offset-2"
            >
              <Info size={18} aria-hidden="true" />
              <span>About Symbraz</span>
            </Link>
          </div>

          {/* Core Focus Highlights */}
          <div className="pt-8 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E2E8F0]/80 shadow-xs">
              <CheckCircle2 size={18} className="text-[#F66207] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                Practical Technology Education
              </span>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E2E8F0]/80 shadow-xs">
              <CheckCircle2 size={18} className="text-[#0A117B] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                Customised Corporate Training
              </span>
            </div>
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#E2E8F0]/80 shadow-xs">
              <CheckCircle2 size={18} className="text-[#F66207] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                Professional Collaboration
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
