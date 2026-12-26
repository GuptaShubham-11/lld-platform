import { Container } from '@/components/core/container';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalProps {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

export function Legal({ title, description, updated, sections }: LegalProps) {
  return (
    <Container className="max-w-2xl px-2 py-12">
      <h1 className="font-space-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <p className="mt-2 text-xs text-muted-foreground">Last updated: {updated}</p>

      {sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="font-space-heading text-lg font-semibold text-foreground">
            {section.heading}
          </h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-2 text-sm leading-6 text-muted-foreground">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </Container>
  );
}
