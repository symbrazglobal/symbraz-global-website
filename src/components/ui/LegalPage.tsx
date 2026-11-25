/**
 * LegalPage — UI Component
 *
 * Shared layout for the legal pages (Privacy Policy, Terms of Use, Cookie
 * Policy): a PageHero title plus the approved document blocks from
 * src/data/legal.ts rendered as readable prose (paragraphs and bullet lists).
 *
 * - Renders the page's single <h1> (via PageHero) inside <main id="main-content">.
 * - Narrow measure (max-w-3xl) for comfortable reading; light background.
 * - The `{{email}}` token in the copy becomes a link (Gmail compose, new tab) for CONTACT.EMAIL.
 * - No headings, dates or other text are added beyond the approved content.
 */

import { Fragment } from "react";
import { Container } from "./Container";
import { PageHero } from "./PageHero";
import { CONTACT } from "@/lib/constants";
import { EMAIL_TOKEN } from "@/data/legal";
import type { LegalBlock, LegalDocument } from "@/data/legal";

function renderText(text: string) {
  const parts = text.split(EMAIL_TOKEN);
  if (parts.length === 1) return text;
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 && (
        <a
          href={CONTACT.EMAIL_COMPOSE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Email ${CONTACT.EMAIL} (opens in a new tab)`}
          className="font-semibold text-[#0A117B] underline underline-offset-4 hover:text-[#060A4A]"
        >
          {CONTACT.EMAIL}
        </a>
      )}
    </Fragment>
  ));
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-[#0A117B]">
        {block.items.map((item) => (
          <li key={item}>{renderText(item)}</li>
        ))}
      </ul>
    );
  }
  return <p>{renderText(block.text)}</p>;
}

export interface LegalPageProps {
  document: LegalDocument;
}

export function LegalPage({ document }: LegalPageProps) {
  return (
    <main id="main-content">
      <PageHero title={document.title} />
      <section
        aria-label={document.title}
        className="bg-white py-16 lg:py-20"
      >
        <Container size="sm">
          <div className="space-y-6 text-base leading-relaxed text-[#475569] sm:text-lg">
            {document.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
