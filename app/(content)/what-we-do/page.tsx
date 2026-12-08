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
  ProgrammeImagePlaceholder,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';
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
      <ProgrammePageHero
        headingId="what-we-do-heading"
        title="What We Do"
        panel
        eyebrow="Our Programmes"
        description="We work with children and schools to strengthen access to inclusive learning, particularly for children with special needs. Teacher development is part of this Education work. WASH, the Food Project and community outreach complement it."
        action={{ href: '/what-we-do/education', label: 'Explore Education' }}
        imageLabel="SeedPower education and community programmes"
        imageSrc="/images/programmes/school-community-gathering.jpg"
        imageAlt="SeedPower students and community members gather at a school campus."
      />

      <Section background="soft" aria-labelledby="programmes-heading">
        <Container>
          <div className="mb-10 grid items-center gap-8 desktop:mb-14 desktop:grid-cols-2 desktop:gap-14">
            <ProgrammeImagePlaceholder
              label="Pupil taking part in a classroom learning activity"
              imageSrc="/images/programmes/classroom-learning-activity.jpg"
              imageAlt="A pupil focuses on a classroom learning activity."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
            <div>
              <Heading
                variant="h2"
                id="programmes-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Our Programmes
              </Heading>
              <Text
                variant="body-lg"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                SeedPower’s wider work aims to improve livelihoods for children,
                caregivers and vulnerable communities through environmentally
                sound, quality-focused interventions that promote positive
                change.
              </Text>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                SeedPower provides education for vulnerable children, children
                with special needs, and those at risk, alongside supporting
                programmes for learners and surrounding communities.
              </Text>
            </div>
          </div>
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
