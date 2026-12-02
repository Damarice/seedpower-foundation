/**
 * Other Programs — /what-we-do/other-programs
 *
 * Consolidates WASH, the sustainable food project, and community outreach.
 * Content and figures are carried over from their former programme pages.
 */
import type { Metadata } from 'next';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageCta,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';

export const metadata: Metadata = {
  title: 'Other Programs',
  description:
    'WASH, a sustainable food project in development, and community outreach support SeedPower Foundation’s education work and surrounding communities.',
  alternates: { canonical: '/what-we-do/other-programs' },
  openGraph: {
    title: 'Other Programs | SeedPower Foundation',
    description:
      'Explore SeedPower Foundation’s WASH, sustainable food, and community outreach initiatives.',
    url: '/what-we-do/other-programs',
    type: 'website',
  },
};

const campusWater = [
  {
    id: 'oyugis-water',
    name: 'Oyugis Campus',
    description:
      'The project serves students at the campus and members of the surrounding community.',
    measures: [
      { label: 'Students served', value: '220' },
      { label: 'Community members', value: '360' },
    ],
  },
  {
    id: 'nyakach-water',
    name: 'Nyakach Campus',
    description:
      'The project serves students at the campus and families in the surrounding community.',
    measures: [
      { label: 'Students served', value: '155' },
      { label: 'Community families', value: '290' },
    ],
  },
] as const;

const foodProjectComponents = [
  'Poultry Farming',
  'Aquaponics',
  'Regenerative Gardening',
  'Dairy Farming',
] as const;

const outreachActivities = [
  {
    id: 'relief-food',
    title: 'Relief Food Programmes',
    description:
      'SeedPower reaches out to disadvantaged families in the Nyakach and Oyugis communities through relief food programmes.',
  },
  {
    id: 'child-rights',
    title: 'Child Rights Advocacy',
    description:
      'SeedPower advocates for the rights of children at risk and children with special needs across the community.',
  },
  {
    id: 'substance-abuse',
    title: 'Substance Abuse Prevention',
    description:
      'SeedPower reaches out to teenage boys to train them against substance and drug abuse, which can lead to depression and crime.',
  },
] as const;

export default function OtherProgramsPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="other-programs-heading"
        title="Other Programs"
        description="WASH, a sustainable food project in development, and community outreach support learners and surrounding communities."
        imageLabel="Supporting programmes photography placeholder"
        imageSrc="/images/programmes/community-outreach-workshop.jpg"
        imageAlt="Community members take part in an outreach workshop."
      />

      <Section background="white" aria-labelledby="wash-heading" id="wash">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'wash', label: 'WASH' },
              { id: 'food-project', label: 'Food Project' },
              { id: 'community-outreach', label: 'Community Outreach' },
            ]}
          />
          <div className="mb-8 grid items-center gap-8 tablet:grid-cols-2 tablet:gap-10 desktop:mb-10 desktop:gap-16">
            <div>
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                School and community support
              </p>
              <Heading
                variant="h2"
                id="wash-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Water, Sanitation &amp; Hygiene
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                SeedPower provides water to both campuses and their surrounding
                communities, alongside sanitation facilities and hygiene
                education.
              </Text>
            </div>
            <ProgrammeImagePlaceholder
              label="Water, sanitation, and hygiene programme photography placeholder"
              imageSrc="/images/programmes/water-storage-tanks.jpg"
              imageAlt="Water storage tanks on school grounds."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
          </div>

          <ul className="m-0 list-none p-0">
            {campusWater.map((campus) => (
              <li
                key={campus.id}
                className="grid gap-6 border-t border-[var(--color-border)] py-7 tablet:grid-cols-[0.8fr_1.2fr] tablet:items-center tablet:gap-10 tablet:py-9"
              >
                <div>
                  <Heading
                    variant="h3"
                    className="mb-2 text-[var(--color-brand)]"
                  >
                    {campus.name}
                  </Heading>
                  <Text
                    variant="body"
                    className="text-[var(--color-text-secondary)]"
                  >
                    {campus.description}
                  </Text>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-5">
                  {campus.measures.map((measure) => (
                    <div
                      key={measure.label}
                      className="border-l-2 border-[var(--color-brand)] pl-4"
                    >
                      <dt className="mb-1 font-[var(--font-body)] text-sm text-[var(--color-text-secondary)]">
                        {measure.label}
                      </dt>
                      <dd className="m-0 font-[var(--font-heading)] text-3xl font-bold text-[var(--color-text-primary)]">
                        {measure.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-4 border-t border-[var(--color-border)] pt-6 tablet:grid-cols-[0.8fr_1.2fr] tablet:gap-10">
            <Heading
              variant="h3"
              className="text-[var(--color-text-primary)]"
            >
              Hygiene education
            </Heading>
            <Text
              variant="body-lg"
              className="text-[var(--color-text-secondary)]"
            >
              Alongside water access and sanitation facilities, SeedPower
              provides hygiene education at both campuses.
            </Text>
          </div>
        </Container>
      </Section>

      <Section
        background="warm"
        aria-labelledby="food-project-heading"
        id="food-project"
      >
        <Container>
          <div className="grid items-center gap-8 desktop:grid-cols-[0.8fr_1.2fr] desktop:gap-16">
            <ProgrammeImagePlaceholder
              label="Sustainable food project photography placeholder"
              imageSrc="/images/programmes/sustainable-food-project-community.jpg"
              imageAlt="Community members gather around the sustainable food project site."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
            <div>
              <div className="mb-4">
                <Badge variant="neutral">In Development</Badge>
              </div>
              <Heading
                variant="h2"
                id="food-project-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Sustainable Food Project
              </Heading>
              <Text
                variant="body-lg"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                SeedPower is putting the project in place to provide learners
                and the wider community with nutrition and hands-on
                agricultural skills. It aims to help farming in the
                communities move beyond subsistence.
              </Text>
              <Text
                variant="body"
                className="mb-6 text-[var(--color-text-secondary)]"
              >
                Once operational, the project is planned to provide nutritious
                food for students at both campuses and create opportunities
                for community members to develop practical agricultural
                skills.
              </Text>
              <Heading
                variant="h3"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Planned project components
              </Heading>
              <ul
                className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 tablet:grid-cols-2"
                aria-label="Planned agricultural activities"
              >
                {foodProjectComponents.map((component) => (
                  <li
                    key={component}
                    className="border-t border-[var(--color-border)] py-3"
                  >
                    <Text
                      variant="body"
                      className="font-semibold text-[var(--color-brand)]"
                    >
                      {component}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        background="white"
        aria-labelledby="community-outreach-heading"
        id="community-outreach"
      >
        <Container>
          <div className="mb-8 grid items-center gap-8 tablet:grid-cols-2 tablet:gap-10 desktop:mb-10 desktop:gap-16">
            <div>
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                Nyakach and Oyugis
              </p>
              <Heading
                variant="h2"
                id="community-outreach-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Community Outreach
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                SeedPower’s community outreach includes food assistance,
                hygiene supplies, child rights advocacy, and substance-abuse
                prevention in Nyakach and Oyugis. It works with disadvantaged
                families, children at risk, and children with special needs.
              </Text>
              <Text
                variant="body-sm"
                className="mt-4 text-[var(--color-text-secondary)]"
              >
                Source material reports that 3,600 people have been reached;
                it does not specify a timeframe.
              </Text>
            </div>
            <ProgrammeImagePlaceholder
              label="Community outreach photography placeholder"
              imageSrc="/images/programmes/outreach-food-distribution.jpg"
              imageAlt="A community member receives food during an outreach."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
          </div>

          <ol
            className="m-0 list-none p-0"
            aria-label="Community outreach activities"
          >
            {outreachActivities.map((activity, index) => (
              <li
                key={activity.id}
                className="grid gap-3 border-t border-[var(--color-border)] py-6 tablet:grid-cols-[60px_0.8fr_1.2fr] tablet:items-start tablet:gap-6 tablet:py-7"
              >
                <span
                  aria-hidden="true"
                  className="font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand)]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Heading
                  variant="h3"
                  className="text-[var(--color-text-primary)]"
                >
                  {activity.title}
                </Heading>
                <Text
                  variant="body"
                  className="text-[var(--color-text-secondary)]"
                >
                  {activity.description}
                </Text>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="other-programs-cta-heading"
        heading="Support SeedPower’s Work"
        description="Your support helps SeedPower continue education and supporting programmes for children and communities."
        buttonLabel="Donate Now"
        buttonHref="/give/donate"
      />
    </>
  );
}
