/**
 * Give — /give
 * Giving hub linking to Donate and Sponsor a Child pathways.
 * 301 redirects from /ways-to-donate/ and /ways-to-donate/online-fundraising/
 * are already live in next.config.ts.
 *
 * /give/events is a conditional page blocked by a client decision
 * (event status of the Indaba Gala 2026 is unconfirmed).
 * Architecture v1.2 Section 13: conditional pages built only when confirmed.
 * No link to /give/events is included here.
 *
 * Architecture v1.2 — Sections 5.1, 11.1, 13 (Phase 6).
 * Visual Design Direction v2.0 — Sections 1–3.
 */
import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import { ButtonLink } from '@/components/ui/ButtonLink';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';

export const metadata: Metadata = {
  title: 'Give',
  description:
    'Support SeedPower Foundation’s education work for children in Kenya. Donate or sponsor a child, with complementary programmes supporting learners and communities.',
  alternates: { canonical: '/give' },
  openGraph: {
    title: 'Give | SeedPower Foundation',
    description:
      'Donate or sponsor a child to support education for vulnerable children and children with special needs in Kenya.',
    url: '/give',
    type: 'website',
  },
};

export default function GivePage() {
  return (
    <>
      <ProgrammePageHero
        headingId="give-heading"
        title="Give"
        description="Education for vulnerable children is SeedPower Foundation’s primary work. Your generosity supports children’s learning and the programmes that serve their families and communities."
        action={{ href: '/give/donate', label: 'Donate Now' }}
        imageLabel="Giving supports SeedPower education"
        imageSrc="/images/programmes/inclusive-classroom-support.jpg"
        imageAlt="A teacher supports pupils with classroom learning materials."
      />

      {/* Giving pathways */}
      <Section background="white" aria-labelledby="pathways-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'pathways-heading', label: 'Ways to Give' },
              { id: 'give-cta-heading', label: 'Make a Difference' },
            ]}
          />
          <Heading
            variant="h2"
            id="pathways-heading"
            className="text-[var(--color-text-primary)] mb-2"
          >
            Ways to Give
          </Heading>
          <Text
            variant="body-lg"
            className="text-[var(--color-text-secondary)] mb-10 tablet:mb-12 max-w-[600px]"
          >
            Choose the giving pathway that works best for you.
          </Text>

          <div className="grid grid-cols-1 items-stretch gap-6 tablet:grid-cols-2 tablet:gap-8 desktop:grid-cols-3">
            <article className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]">
              <ProgrammeImagePlaceholder
                label="Community members receive relief food during an outreach"
                imageSrc="/images/programmes/community-food-assistance.jpg"
                imageAlt="Community members receive relief food during an outreach."
                imageSizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="relative aspect-[16/10] w-full"
              />
              <div className="flex flex-1 flex-col items-start p-6">
                <Heading variant="h3" className="mb-3 text-[var(--color-brand)]">
                  Donate
                </Heading>
                <Text variant="body" className="mb-5 flex-1 text-[var(--color-text-primary)]">
                  Make a one-time or recurring donation to support education
                  for children and the programmes that complement this work.
                  Every amount counts.
                </Text>
                <ButtonLink href="/give/donate" variant="primary" size="default">
                  Donate Now
                </ButtonLink>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]">
              <ProgrammeImagePlaceholder
                label="Pupils presenting their learning materials in a classroom"
                imageSrc="/images/programmes/sponsored-students-classroom.jpg"
                imageAlt="Pupils present their learning materials in a classroom."
                imageSizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="relative aspect-[16/10] w-full"
              />
              <div className="flex flex-1 flex-col items-start p-6">
                <Heading variant="h3" className="mb-3 text-[var(--color-brand)]">
                  Sponsor a Child
                </Heading>
                <Text variant="body" className="mb-5 flex-1 text-[var(--color-text-primary)]">
                  Support a child&apos;s access to education at one of
                  SeedPower Foundation&apos;s campuses through the child
                  sponsorship programme.
                </Text>
                <ButtonLink
                  href="/get-involved/sponsor-a-child"
                  variant="ghost"
                  size="default"
                  aria-label="Learn more about Sponsor a Child"
                >
                  Learn More
                </ButtonLink>
              </div>
            </article>

            <article className="flex flex-col rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
              <Heading variant="h3" className="mb-3 text-[var(--color-text-secondary)]">
                Events
              </Heading>
              <Text variant="body-sm" className="text-[var(--color-text-secondary)]">
                SeedPower Foundation hosts fundraising events to support
                education and complementary programmes. Event details will be
                published here when confirmed.
              </Text>
            </article>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="brand" aria-labelledby="give-cta-heading">
        <Container variant="narrow">
          <div className="flex flex-col items-center text-center gap-6">
            <Heading
              variant="h2"
              id="give-cta-heading"
              className="text-[var(--color-text-on-brand)]"
            >
              Make a Difference Today
            </Heading>
            <Text
              variant="body-lg"
              className="text-[var(--color-text-on-brand)] max-w-prose"
            >
              Your support helps children in Kenya access quality education
              and empowers communities to build lasting self-reliance.
            </Text>
            <ButtonLink
              href="/give/donate"
              variant="ghost"
              size="default"
              className="border-white text-white hover:bg-white/10"
            >
              Donate Now
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
