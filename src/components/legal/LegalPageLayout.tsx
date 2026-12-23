import { Fragment } from "react";
import { PageHero } from "@/components/common/PageHero";

const CONTACT_PATTERN = /(info@breepsofbiz\.com|\+91\s?\d{5}\s?\d{5})/gi;

function renderWithContactLinks(text: string) {
  const parts = text.split(CONTACT_PATTERN);
  return parts.map((part, idx) => {
    if (part.toLowerCase() === "info@breepsofbiz.com") {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-navy"
        >
          {part}
        </a>
      );
    }
    if (/^\+91\s?\d{5}\s?\d{5}$/.test(part)) {
      const tel = part.replace(/\s+/g, "");
      return (
        <a
          key={idx}
          href={`tel:${tel}`}
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-navy"
        >
          {part}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  subsections?: {
    subheading: string;
    paragraphs: string[];
  }[];
  bullets?: string[];
};

export function LegalPageLayout({
  badge,
  title,
  summary,
  lastUpdated,
  sections,
}: {
  badge: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-white text-foreground">
      <PageHero badge={badge} title={title} text={summary}>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          Last updated: {lastUpdated}
        </p>
      </PageHero>

      <section className="container-x py-12 pt-0 sm:py-16 lg:py-20 sm:pt-0 lg:pt-0">
        <div className=" space-y-10 sm:space-y-12">
          {sections.map((section, idx) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-b border-border/70 pb-8 last:border-b-0 last:pb-0 sm:pb-10"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-[1.65rem]">
                <span className="mr-2 font-mono text-sm font-semibold text-primary">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                {section.heading}
              </h2>

              {section.paragraphs?.map((text, pIdx) => (
                <p
                  key={pIdx}
                  className="mt-4 text-base leading-relaxed text-muted-foreground"
                >
                  {renderWithContactLinks(text)}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-primary">
                  {section.bullets.map((item, bIdx) => (
                    <li key={bIdx}>{renderWithContactLinks(item)}</li>
                  ))}
                </ul>
              )}

              {section.subsections?.map((sub, sIdx) => (
                <div key={sIdx} className="mt-6">
                  <h3 className="text-lg font-semibold text-navy">
                    {sub.subheading}
                  </h3>
                  {sub.paragraphs.map((text, pIdx) => (
                    <p
                      key={pIdx}
                      className="mt-2.5 text-base leading-relaxed text-muted-foreground"
                    >
                      {renderWithContactLinks(text)}
                    </p>
                  ))}
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
