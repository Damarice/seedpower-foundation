/**
 * Impact Overview — /impact
 * The original URL is unavailable; content is grounded in published programme
 * information from SeedPower's homepage, About Us, and What We Do pages.
 */
import type { Metadata } from 'next';
import Link from 'next/link';
import { ImpactStatsSection } from '@/components/sections/ImpactStatsSection';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageCta,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { IMPACT_STATISTICS } from '@/lib/impactStatistics';
import {
  COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
  COMPLEMENTARY_PROGRAMMES_TITLE,
} from '@/lib/programmeContent';

export const metadata: Metadata = {
  title: 'Our Impact',
  description:
    'Christ-centered, inclusive education and community programmes that nurture potential and build lasting transformation.',
  alternates: { canonical: '/impact' },
  openGraph: {
    title: 'Our Impact | SeedPower Foundation',
    description:
      'Christ-centered, inclusive education and community programmes that nurture potential and build lasting transformation.',
    url: '/impact',
    type: 'website',
  },
};

const impactAreas = [
  {
    title: 'Education',
    description:
      'Education centres in Oyugis and Nyakach serve vulnerable children, children at risk, and children with special needs. Teacher development with Little Light House USA supports inclusive education with teachers, parents, social workers, community leaders and community organisations.',
    imageSrc: '/images/programmes/programme-education-card.jpg',
    imageAlt: 'Two pupils read together in a classroom.',
    links: [{ label: 'Explore Education', href: '/what-we-do/education' }],
  },
  {
    title: COMPLEMENTARY_PROGRAMMES_TITLE,
    description: COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
    imageSrc: '/images/programmes/school-water-point.jpg',
    imageAlt: 'Pupils collect water at a school water point.',
    links: [{ label: `Explore ${COMPLEMENTARY_PROGRAMMES_TITLE}`, href: '/what-we-do/other-programs' }],
  },
] as const;

export default function ImpactPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="impact-heading"
        title="Our Impact"
        description={[
          'Guided by Christ’s love, SeedPower transforms lives through tuition-free, inclusive education, particularly for children at risk and those with special needs. Through teacher development and parental empowerment, we create supportive learning environments where every child can learn, grow and thrive.',
          'Beyond education, our WASH, sustainable food and agriculture, and community outreach programmes strengthen families, empower youth and women, and build resilient, self-reliant communities.',
          'Together, we are planting seeds of hope, nurturing God-given potential and creating lasting transformation for generations to come.',
        ]}
        imageLabel="Impact photography placeholder"
        imageSrc="/images/programmes/impact-classroom-learning.jpg"
        imageAlt="Pupils take part in a classroom lesson at a SeedPower education centre."
      />

      <ImpactStatsSection
        ariaLabel="Impact statistics"
        stats={IMPACT_STATISTICS}
      />

      <Section background="soft" aria-labelledby="impact-areas-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'impact-areas-heading', label: 'Impact Areas' },
              { id: 'stories-cta-heading', label: 'Support the Work' },
            ]}
          />
          <div className="mb-10 flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between">
            <div className="max-w-[760px]">
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                Our work
              </p>
              <Heading
                variant="h2"
                id="impact-areas-heading"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Where change takes shape
              </Heading>
              <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
                Education is SeedPower’s primary work; complementary programmes
                support learners and surrounding communities.
              </Text>
            </div>
            <ButtonLink
              href="/impact/success-stories"
              variant="ghost"
              size="default"
              className="shrink-0"
            >
              Read the Stories
            </ButtonLink>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 tablet:grid-cols-2 tablet:gap-8">
            {impactAreas.map((area) => (
              <li
                key={area.title}
                className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]"
              >
                <ProgrammeImagePlaceholder
                  label={`${area.title} impact`}
                  imageSrc={area.imageSrc}
                  imageAlt={area.imageAlt}
                  imageSizes="(max-width: 767px) 100vw, 50vw"
                  className="relative aspect-[16/10] w-full"
                />
                <div className="flex flex-1 flex-col items-start p-5 tablet:p-7">
                  <Heading
                    variant="h3"
                    className="mb-3 text-[var(--color-text-primary)]"
                  >
                    {area.title}
                  </Heading>
                  <Text variant="body" className="text-[var(--color-text-secondary)]">
                    {area.description}
                  </Text>
                  <div className="mt-auto flex flex-col items-start gap-1 pt-4">
                    {area.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-brand)] underline decoration-[var(--color-brand)] underline-offset-4 transition-colors hover:text-[var(--color-brand-hover)] focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-[color:var(--focus-ring-color)] focus-visible:[outline-style:var(--focus-ring-style)] focus-visible:outline-offset-[var(--focus-ring-offset)]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="impact-cta-heading"
        heading="Support Education"
        description="Your support helps children access education and sustains the programmes that serve students and surrounding communities."
        buttonLabel="Donate Now"
        buttonHref="/give/donate"
      />
    </>
  );
}
