import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/ui/LegalPage";
import { PRIVACY_POLICY } from "@/data/legal";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: PRIVACY_POLICY.metaDescription,
  path: "/privacy",
});

/**
 * Privacy Policy — /privacy
 * CONTENT_SPEC — approved text only, rendered from src/data/legal.ts.
 * Subject to company review before public launch (see the note in legal.ts).
 */
export default function PrivacyPage() {
  return <LegalPage document={PRIVACY_POLICY} />;
}
