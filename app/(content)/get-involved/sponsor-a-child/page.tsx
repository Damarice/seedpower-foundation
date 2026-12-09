/**
 * Sponsor a Child — /get-involved/sponsor-a-child
 * Content is based on the original sponsorship page and its linked programme
 * information. No individual child profiles or sponsorship amounts are added.
 */
import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Heading, Text } from '@/components/ui/Typography';
import { COMPLEMENTARY_PROGRAMMES_TITLE } from '@/lib/programmeContent';

export const metadata: Metadata = {
  title: 'Sponsor a Child',
  description:
    'Support a child’s education through SeedPower Foundation’s sponsorship programme.',
  alternates: { canonical: '/get-involved/sponsor-a-child' },
  openGraph: {
    title: 'Sponsor a Child | SeedPower Foundation',
    description:
      'Learn how to support a child’s education through SeedPower Foundation.',
    url: '/get-involved/sponsor-a-child',
    type: 'website',
  },
};

const educationAreas = [
  'Education for children from early childhood through elementary level',
  'Teacher training and outreach',
] as const;

const otherProgramAreas = [
  'Family and community outreach, including youth empowerment',
  'Sustainable food systems',
  'Water and sanitation',
] as const;

export default function SponsorAChildPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="sponsor-heading"
        title="Sponsor a Child"
        description="Support a child’s access to education through SeedPower Foundation’s sponsorship programme."
        action={{
          href: '#programme-areas-heading',
          label: 'Explore Programme Areas',
        }}
        imageLabel="SeedPower education photography placeholder"
        imageSrc="/images/programmes/sponsored-students-classroom.jpg"
        imageAlt="Pupils present their learning materials in a classroom."
      />

      <Section background="white" aria-labelledby="sponsorship-message-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'sponsorship-message-heading', label: 'Sponsorship' },
              { id: 'programme-areas-heading', label: 'Programme Areas' },
              { id: 'sponsorship-cta-heading', label: 'Next Steps' },
            ]}
          />
          <div className="grid items-center gap-8 tablet:grid-cols-2 desktop:gap-16">
            <div className="max-w-[600px]">
              <Heading
                variant="h2"
                id="sponsorship-message-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Every Donation Matters
              </Heading>
              <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
                Even a small contribution helps children get an education.
              </Text>
            </div>
            <ProgrammeImagePlaceholder
              label="Children’s education sponsorship photography placeholder"
              imageSrc="/images/programmes/sponsored-student-learning.jpg"
              imageAlt="A teacher guides pupils during a classroom activity."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
          </div>
        </Container>
      </Section>

      <Section background="warm" aria-labelledby="programme-areas-heading">
        <Container>
          <div className="mb-8 max-w-[760px] tablet:mb-10">
            <Heading
              variant="h2"
              id="programme-areas-heading"
              className="mb-3 text-[var(--color-text-primary)]"
            >
              Education at the Core
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              Education for children is SeedPower Foundation’s primary work.
              Complementary programmes support learners and their communities.
            </Text>
          </div>
          <div className="grid gap-6 tablet:grid-cols-2 desktop:gap-8">
            <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]">
              <ProgrammeImagePlaceholder
                label="Education programme photography"
                imageSrc="/images/programmes/programme-education-card.jpg"
                imageAlt="Two pupils read together in a classroom."
                imageSizes="(max-width: 767px) 100vw, 50vw"
                className="relative aspect-[16/10] w-full"
              />
              <div className="p-5 tablet:p-7">
                <Heading
                  variant="h3"
                  className="mb-3 text-[var(--color-brand)]"
                >
                  Education
                </Heading>
                <ul className="m-0 mb-5 list-none p-0">
                  {educationAreas.map((area) => (
                    <li
                      key={area}
                      className="border-t border-[var(--color-border)] py-4 font-[var(--font-body)] text-[length:var(--text-body)] leading-[var(--text-body--lh)] text-[var(--color-text-secondary)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="/what-we-do/education"
                  variant="ghost"
                  size="sm"
                >
                  Explore Education
                </ButtonLink>
              </div>
            </article>
            <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[var(--shadow-card)]">
              <ProgrammeImagePlaceholder
                label="Complementary programmes photography"
                imageSrc="/images/programmes/school-water-point.jpg"
                imageAlt="Pupils collect water at a school water point."
                imageSizes="(max-width: 767px) 100vw, 50vw"
                className="relative aspect-[16/10] w-full"
              />
              <div className="p-5 tablet:p-7">
                <Heading
                  variant="h3"
                  className="mb-3 text-[var(--color-text-primary)]"
                >
                  {COMPLEMENTARY_PROGRAMMES_TITLE}
                </Heading>
                <ul className="m-0 mb-5 list-none p-0">
                  {otherProgramAreas.map((area) => (
                    <li
                      key={area}
                      className="border-t border-[var(--color-border)] py-4 font-[var(--font-body)] text-[length:var(--text-body)] leading-[var(--text-body--lh)] text-[var(--color-text-secondary)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="/what-we-do/other-programs"
                  variant="ghost"
                  size="sm"
                >
                  Explore {COMPLEMENTARY_PROGRAMMES_TITLE}
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      <Section background="brand" aria-labelledby="sponsorship-cta-heading">
        <Container>
          <div className="flex flex-col items-start gap-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-10">
            <div className="max-w-[680px]">
              <Heading
                variant="h2"
                id="sponsorship-cta-heading"
                className="mb-3 text-white"
              >
                Your Support Means a Lot
              </Heading>
              <Text variant="body-lg" className="text-white/90">
                Visit the sponsorship portal, make a donation, or explore
                volunteering with SeedPower.
              </Text>
            </div>
            <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">
              <ButtonLink
                href="http://www.gobgi.org/seedpowerkenya/"
                variant="ghost"
                size="default"
                className="shrink-0 border-white text-white hover:bg-white/10 hover:text-white"
              >
                Visit the Sponsorship Portal
              </ButtonLink>
              <ButtonLink
                href="/give/donate"
                variant="ghost"
                size="default"
                className="shrink-0 border-white text-white hover:bg-white/10 hover:text-white"
              >
                Donate
              </ButtonLink>
              <ButtonLink
                href="/get-involved/volunteer"
                variant="ghost"
                size="default"
                className="shrink-0 border-white text-white hover:bg-white/10 hover:text-white"
              >
                Volunteer
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
