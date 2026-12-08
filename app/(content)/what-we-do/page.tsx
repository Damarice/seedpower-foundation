/**
 * What We Do — /what-we-do
 * Programme hub page highlighting Education and supporting programmes.
 *
 * Content sourced from:
 *   - docs/research/full-website-discovery-report.md (page 4)
 *   - docs/research/content-verification-and-sitemap.md (page 4)
 *   - docs/content/page-what-we-do.html
 *
 * Architecture v1.2 — Sections 2, 5.1, 11.1, 13 (Phase 6).
 * Visual Design Direction v2.0 — Sections 1–3.
 */
import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/ui/Typography';
import { ProgrammeCard } from '@/components/composite/ProgrammeCard';
import {
  COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
  COMPLEMENTARY_PROGRAMMES_TITLE,
} from '@/lib/programmeContent';

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'SeedPower Foundation supports school-based education and teacher development, alongside WASH, food and community outreach programmes.',
  alternates: { canonical: '/what-we-do' },
  openGraph: {
    title: 'What We Do | SeedPower Foundation',
    description:
      'Education for children and schools, with supporting programmes serving communities in Kenya.',
    url: '/what-we-do',
    type: 'website',
  },
};

const programmes = [
  {
    title: 'Education',
    description:
      'Education for vulnerable children and children with special needs includes school-based support at Oyugis and Nyakach, inclusive education and teacher development.',
    className: 'bg-[var(--color-brand-surface)]',
    href: '/what-we-do/education',
    imageSrc: '/images/programmes/programme-education-card.jpg',
    imageLoading: 'eager' as const,
    imageAlt: 'Two pupils read together in a classroom.',
  },
  {
    title: COMPLEMENTARY_PROGRAMMES_TITLE,
    description: COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
    href: '/what-we-do/other-programs',
    imageSrc: '/images/programmes/school-water-point.jpg',
    imageAlt: 'Pupils collect water at a school water point.',
  },
];

export default function WhatWeDoPage() {
  return (
    <div className="what-we-do-page">
      {/* Page header */}
      <Section background="soft" aria-labelledby="what-we-do-heading">
        <Container variant="narrow">
          <Heading
            variant="h1"
            id="what-we-do-heading"
            className="text-[var(--color-text-primary)] mb-4"
          >
            What We Do
          </Heading>
          <Text variant="body-lg" className="text-[var(--color-text-primary)]">
            We work with children and schools to strengthen access to
            inclusive learning, particularly for children with special needs.
            Teacher development is part of this Education work. WASH, the Food
            Project and community outreach complement it.
          </Text>
          <Text
            variant="body"
            className="mt-4 text-[var(--color-text-primary)]"
          >
            SeedPower’s wider work aims to improve livelihoods for children,
            caregivers and vulnerable communities through environmentally
            sound, quality-focused interventions that promote positive
            change.
          </Text>
        </Container>
      </Section>

      {/* Programme grid */}
      <Section background="white" aria-labelledby="programmes-heading">
        <Container>
          <Heading
            variant="h2"
            id="programmes-heading"
            className="text-[var(--color-text-primary)] mb-2"
          >
            Our Programmes
          </Heading>
          <Text
            variant="body-lg"
            className="text-[var(--color-text-secondary)] mb-6 tablet:mb-8 max-w-[760px]"
          >
            SeedPower provides education for vulnerable children, children
            with special needs, and those at risk, alongside supporting
            programmes for learners and surrounding communities.
          </Text>
          <div className="grid grid-cols-1 items-start gap-6 tablet:grid-cols-2 tablet:gap-8">
            {programmes.map((programme) => (
              <ProgrammeCard key={programme.href} {...programme} />
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
