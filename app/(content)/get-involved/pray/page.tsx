/**
 * Pray — /get-involved/pray
 */
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import {
  ProgrammePageCta,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';
import { Heading, Text } from '@/components/ui/Typography';

export const metadata: Metadata = {
  title: 'Pray',
  description:
    'Partner with SeedPower Foundation in prayer for children, educators, leaders, programmes, communities, and financial provision.',
  alternates: { canonical: '/get-involved/pray' },
};

const prayerPoints = [
  {
    title: 'Children and Learners',
    description:
      'Pray for the health, protection, education, and holistic development of our learners, especially children at risk and those with special needs.',
  },
  {
    title: 'Teachers and Staff',
    description:
      'Pray for wisdom, strength, good health, and provision as they faithfully serve and nurture every child.',
  },
  {
    title: 'Leadership and Founders',
    description:
      "Pray for God's guidance, discernment, unity, and wisdom in leading the Foundation.",
  },
  {
    title: 'Sustainable Projects',
    description:
      'Pray for the successful development of the SeedPower Guest House and sustainable food and agriculture projects to reduce dependence on donations.',
  },
  {
    title: 'Teacher Development',
    description:
      'Pray for greater opportunities to equip educators and community stakeholders to advance inclusive education.',
  },
  {
    title: 'Turkana Mission Outreach',
    description:
      'Pray for financial provision, safe travel, successful outreach, and lasting transformation in the communities we serve.',
  },
  {
    title: 'Partners and Supporters',
    description:
      "Pray for God's blessings upon our existing partners, donors, and volunteers, and for new partnerships to further our mission.",
  },
  {
    title: 'Community Transformation',
    description:
      'Pray for vulnerable families, youth, and women to experience hope, empowerment, and improved livelihoods.',
  },
  {
    title: 'Spiritual Growth',
    description:
      'Pray that through our work, more people may experience God\'s love and that SeedPower remains faithful to His calling.',
  },
  {
    title: 'Financial Provision',
    description:
      "Pray for sufficient resources to support teachers' salaries, school operations, and the growing needs of our programmes.",
  },
] as const;

export default function PrayPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="pray-heading"
        title="Pray"
        description="Partner with SeedPower in prayer as we plant seeds of hope, nurture God-given potential, and transform lives."
        imageLabel="Prayer at SeedPower"
        imageSrc="/images/programmes/community-outreach-workshop.jpg"
        imageAlt="SeedPower partners gather for community outreach and prayer."
      />

      <Section background="white" aria-labelledby="prayer-focus-heading">
        <Container>
          <SectionJumpNav
            items={[{ id: 'prayer-focus-heading', label: 'Prayer Focus' }]}
          />
          <div className="mb-8 max-w-[760px]">
            <Heading
              variant="h2"
              id="prayer-focus-heading"
              className="mb-4 text-[var(--color-text-primary)]"
            >
              Join Us in Prayer
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              We invite you to partner with us in prayer as we plant seeds of hope,
              nurture God-given potential, and transform lives.
            </Text>
          </div>

          <ul
            className="m-0 grid list-none grid-cols-1 gap-5 p-0 tablet:grid-cols-2 desktop:gap-6"
            aria-label="Prayer points"
          >
            {prayerPoints.map((point, index) => (
              <li
                key={point.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5 shadow-[var(--shadow-card)] tablet:p-6"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-surface)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand)]"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Heading variant="h3" className="mb-0 text-[var(--color-text-primary)]">
                    {point.title}
                  </Heading>
                </div>
                <Text variant="body" className="text-[var(--color-text-secondary)]">
                  {point.description}
                </Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="pray-cta-heading"
        heading="Pray with Us"
        description="Thank you for lifting SeedPower, our learners, staff, partners, and communities before God."
        buttonLabel="Contact SeedPower"
        buttonHref="/contact"
      />
    </>
  );
}
