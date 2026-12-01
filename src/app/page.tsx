import { createPageMetadata } from "@/lib/metadata";
import {
  HeroSection,
  IntroSection,
  WhatWeDoSection,
  TechnologyAreasSection,
  WhyChooseSection,
  LearningApproachSection,
  TeamPreviewSection,
  CorporateSpotlightSection,
  PartnershipsSpotlightSection,
  FinalCtaSection,
} from "@/components/home";
import { BRAND } from "@/lib/constants";

export const metadata = createPageMetadata({
  title: `${BRAND.NAME_SHORT} - ${BRAND.TAGLINE}`,
  description: BRAND.CENTRAL_NARRATIVE,
  path: "/",
});


export default function HomePage() {
  return (
    <main id="main-content">
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. Company introduction / narrative */}
      <IntroSection />
      {/* 3. What We Do — 5 capability pillars */}
      <WhatWeDoSection />
      {/* 4. Technology areas — 13 focus tiles */}
      <TechnologyAreasSection />
      {/* 5. Why Choose Symbraz Global — 6 value pillars */}
      <WhyChooseSection />
      {/* 6. Learning approach — Learn. Apply. Grow. */}
      <LearningApproachSection />
      {/* 6a. Leadership team preview — links to /team */}
      <TeamPreviewSection />
      {/* 7. Corporate training spotlight */}
      <CorporateSpotlightSection />
      {/* 8. Partnerships spotlight */}
      <PartnershipsSpotlightSection />
      {/* 9. Final conversion banner */}
      <FinalCtaSection />
    </main>
  );
}
