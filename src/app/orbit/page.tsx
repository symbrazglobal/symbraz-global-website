import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Layers, ArrowLeft, Mail } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export const metadata = createPageMetadata({
  title: "Symbraz Orbit - Coming Soon",
  description: "Symbraz Global's upcoming digital product ecosystem designed to scale digital productivity and capabilities.",
  path: "/orbit",
});

export default function OrbitPage() {
  return (
    <main id="main-content" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <Container size="md">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 sm:p-12 lg:p-16 text-center shadow-sm">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
            Coming Soon
          </div>

          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FFF7ED] text-[#F66207] flex items-center justify-center mb-6">
            <Layers size={32} />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A117B] tracking-tight mb-4 font-heading">
            Symbraz Orbit
          </h1>

          <p className="text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto mb-8">
            Symbraz Global&apos;s upcoming digital product ecosystem designed to scale digital productivity and capabilities. Stay tuned for updates.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <LinkButton href="/" variant="primary" size="md" leftIcon={<ArrowLeft size={16} />}>
              Return to Homepage
            </LinkButton>
            <LinkButton
              href={`${CONTACT.EMAIL_COMPOSE_URL}&su=Symbraz%20Orbit%20Updates`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Request Updates (opens in a new tab)"
              variant="outline"
              size="md"
              leftIcon={<Mail size={16} />}
            >
              Request Updates
            </LinkButton>
          </div>
        </div>
      </Container>
    </main>
  );
}
