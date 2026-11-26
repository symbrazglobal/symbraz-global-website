import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/ui/LegalPage";
import { COOKIE_POLICY } from "@/data/legal";


export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description: COOKIE_POLICY.metaDescription,
  path: "/cookies",
});


/**
 * Cookie Policy — /cookies
 * CONTENT_SPEC — approved text only, rendered from src/data/legal.ts.
 * Subject to company review before public launch (see the note in legal.ts).
 */
export default function CookiePolicyPage() {
  return <LegalPage document={COOKIE_POLICY} />;
}
