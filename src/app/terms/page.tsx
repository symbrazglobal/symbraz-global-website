import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/ui/LegalPage";
import { TERMS_OF_USE } from "@/data/legal";

export const metadata = createPageMetadata({
  title: "Terms of Use",
  description: TERMS_OF_USE.metaDescription,
  path: "/terms",
});

/**
 * Terms of Use — /terms
 * CONTENT_SPEC — approved text only, rendered from src/data/legal.ts.
 * Subject to company review before public launch (see the note in legal.ts).
 */
export default function TermsPage() {
  return <LegalPage document={TERMS_OF_USE} />;
}
