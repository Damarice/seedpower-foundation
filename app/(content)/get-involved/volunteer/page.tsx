/**
 * Volunteer — /get-involved/volunteer
 * Content is based on the original Volunteer page, including its
 * participation areas and mission-trip information.
 */
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageCta,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';
import { Heading, Text } from '@/components/ui/Typography';
import { COMPLEMENTARY_PROGRAMMES_TITLE } from '@/lib/programmeContent';

export const metadata: Metadata = {
  title: 'Volunteer',
  description:
    'Volunteer in SeedPower Foundation’s education work, including children’s learning and teacher development, or contribute to supporting community programmes.',
  alternates: {
    canonical: '/get-involved/volunteer',
  },
  openGraph: {
    title: 'Volunteer | SeedPower Foundation',
    description:
      'Explore ways to support education for children and contribute to SeedPower Foundation’s community programmes.',
    url: '/get-involved/volunteer',
    type: 'website',
  },
};

const volunteerAreas = [
  {
    title: 'Education',
    description:
      'Help children learn at SeedPower’s campuses and contribute to teacher professional development and training.',
    imageSrc: '/images/programmes/inclusive-classroom-support.jpg',
    imageAlt: 'A teacher supports pupils with classroom learning materials.',
  },
  {
    title: COMPLEMENTARY_PROGRAMMES_TITLE,
    description:
      'Join SeedPower’s community and family outreach or volunteer at the Sustainable Food Project.',
    imageSrc: '/images/programmes/community-outreach-workshop.jpg',
    imageAlt: 'Community members take part in an outreach meeting.',
  },
] as const;

export default function VolunteerPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="volunteer-page-heading"
        title="Volunteer"
        description="Share your time in children’s learning and teacher development, or contribute to community outreach and the Sustainable Food Project."
        action={{
          href: '#volunteer-areas-heading',
          label: 'Ways to Volunteer',
        }}
        imageLabel="Volunteer photography placeholder"
        imageSrc="/images/programmes/volunteer-outreach-session.jpg"
        imageAlt="Participants meet during a school-based outreach activity."
      />

      <Section background="white" aria-labelledby="volunteer-areas-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'volunteer-areas-heading', label: 'Ways to Volunteer' },
              { id: 'mission-trips-heading', label: 'Mission Trips' },
              { id: 'volunteer-cta-heading', label: 'Get in Touch' },
            ]}
          />
          <div className="mb-8 max-w-[760px] tablet:mb-10">
            <Heading
              variant="h2"
              id="volunteer-areas-heading"
              className="mb-3 text-[var(--color-text-primary)]"
            >
              Ways to Volunteer
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              You can volunteer in education and supporting programmes:
            </Text>
          </div>

          <ol
            className="m-0 grid list-none gap-6 p-0 tablet:grid-cols-2 tablet:gap-8"
            aria-label="Volunteering areas"
          >
            {volunteerAreas.map((area, index) => (
              <li
                key={area.title}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]"
              >
                <ProgrammeImagePlaceholder
                  label={`${area.title} volunteer photography`}
                  imageSrc={area.imageSrc}
                  imageAlt={area.imageAlt}
                  imageSizes="(max-width: 767px) 100vw, 50vw"
                  className="relative aspect-[16/10] w-full"
                />
                <div className="p-5 tablet:p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-surface)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand)]"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Heading
                      variant="h3"
                      className="mb-0 text-[var(--color-text-primary)]"
                    >
                      {area.title}
                    </Heading>
                  </div>
                  <Text
                    variant="body"
                    className="text-[var(--color-text-secondary)]"
                  >
                    {area.description}
                  </Text>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="mission-trips-heading">
        <Container>
          <div className="grid items-center gap-8 tablet:grid-cols-2 desktop:gap-16">
            <div className="max-w-[600px]">
              <Heading
                variant="h2"
                id="mission-trips-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Mission Trips
              </Heading>
              <Text
                variant="body-lg"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                Visit as an individual or as a group for one week up to one
                month.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                A mission trip can widen your worldview, introduce you to other
                cultures, and let you experience life at SeedPower.
              </Text>
            </div>
            <ProgrammeImagePlaceholder
              label="SeedPower volunteer mission trip photography placeholder"
              imageSrc="/images/programmes/volunteer-outreach-team.jpg"
              imageAlt="SeedPower volunteers and partners gather outside a school."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
          </div>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="volunteer-cta-heading"
        heading="Together We Can Change The World!"
        description="Share your time and skills at SeedPower. Contact us to ask about volunteering."
        buttonLabel="Become a Volunteer"
        buttonHref="/contact"
      />
    </>
  );
}
