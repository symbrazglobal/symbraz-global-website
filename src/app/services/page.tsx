import { createPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_HERO, SERVICE_MODULES } from "@/data/services";

export const metadata = createPageMetadata({
  title: "Services",
  description: SERVICES_HERO.description,
  path: "/services",
});

/**
 * Services — /services
 * FRD §5 (page 3) | CONTENT_SPEC §3 — five modules, approved overview text.
 *
 * Module CTAs are rendered only when `live` is true in src/data/services.ts,
 * so this page never links to a route that does not exist yet.
 * Each module section has an anchor id (e.g. #technology-solutions); the
 * `scroll-mt-24` offset clears the 64px sticky header.
 */
export default function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero
        title={SERVICES_HERO.title}
        description={SERVICES_HERO.description}
      />

      {SERVICE_MODULES.map((service, index) => {
        const Icon = service.icon;
        const headingId = `service-${service.id}-heading`;
        const isOrange = index % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={headingId}
            className={[
              "scroll-mt-24 border-b border-[#E2E8F0] py-14 lg:py-20",
              index % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]",
            ].join(" ")}
          >
            <Container size="lg">
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                <Reveal className="flex items-center gap-4 lg:col-span-4">
                  <span
                    className={[
                      "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl",
                      isOrange
                        ? "bg-[#FFF7ED] text-[#F66207]"
                        : "bg-[#EEF2FF] text-[#0A117B]",
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    <Icon size={28} />
                  </span>
                  <h2
                    id={headingId}
                    className="text-2xl font-bold tracking-tight text-[#0A117B] sm:text-3xl"
                  >
                    {service.title}
                  </h2>
                </Reveal>

                <Reveal className="lg:col-span-8" delay={100}>
                  <p className="max-w-3xl text-lg leading-relaxed text-[#475569]">
                    {service.overview}
                  </p>
                  {service.live && (
                    <div className="mt-6">
                      <LinkButton
                        href={service.cta.href}
                        variant="outline"
                        size="md"
                      >
                        {service.cta.label}
                      </LinkButton>
                    </div>
                  )}
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}
    </main>
  );
}
