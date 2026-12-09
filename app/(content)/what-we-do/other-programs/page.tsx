/**
 * Complementary Programmes — /what-we-do/other-programs
 *
 * Consolidates WASH, sustainable projects, and community outreach.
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
import {
  COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
  COMPLEMENTARY_PROGRAMMES_TITLE,
} from '@/lib/programmeContent';

export const metadata: Metadata = {
  title: COMPLEMENTARY_PROGRAMMES_TITLE,
  description: COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
  alternates: { canonical: '/what-we-do/other-programs' },
  openGraph: {
    title: `${COMPLEMENTARY_PROGRAMMES_TITLE} | SeedPower Foundation`,
    description: COMPLEMENTARY_PROGRAMMES_DESCRIPTION,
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
      { label: 'Students', value: '225' },
      { label: 'Families', value: '360' },
    ],
  },
  {
    id: 'nyakach-water',
    name: 'Nyakach Campus',
    description:
      'The project serves students at the campus and families in the surrounding community.',
    measures: [
      { label: 'Students', value: '185' },
      { label: 'Families', value: '315' },
    ],
  },
] as const;

const foodProjectComponents = [
  'Poultry Farming',
  'Aquaponics',
  'Regenerative Gardening',
  'Dairy Farming',
] as const;

const outreachInitiatives = [
  {
    id: 'food-nutrition',
    title: 'Food and Nutrition Support',
    description:
      'Providing food assistance to vulnerable individuals and families facing hunger and food insecurity.',
  },
  {
    id: 'medical-healthcare',
    title: 'Medical and Healthcare Support',
    description:
      'Facilitating access to medical assistance and promoting health awareness.',
  },
  {
    id: 'water-sanitation-hygiene',
    title: 'Water, Sanitation and Hygiene (WASH)',
    description:
      'Promoting access to water, improved sanitation and healthy hygiene practices.',
  },
  {
    id: 'advocacy-awareness',
    title: 'Advocacy and Awareness',
    description:
      'Championing the rights, dignity and inclusion of vulnerable children, persons with disabilities and marginalised communities.',
  },
] as const;

export default function OtherProgramsPage() {
  return (
    <div className="what-we-do-page">
      <ProgrammePageHero
        headingId="other-programs-heading"
        title={COMPLEMENTARY_PROGRAMMES_TITLE}
        description="WASH, community outreach, and sustainable projects support healthier learning and a more resilient future."
        action={{ href: '#wash', label: 'Explore WASH' }}
        imageLabel="Supporting programmes photography placeholder"
        imageSrc="/images/programmes/community-outreach-workshop.jpg"
        imageAlt="Community members take part in an outreach workshop."
      />

      <Section background="soft" aria-labelledby="wash-heading" id="wash">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'wash', label: 'WASH' },
              { id: 'food-project', label: 'Food Project' },
              { id: 'guest-house', label: 'Guest House' },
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
                Water, Sanitation &amp; Hygiene (WASH)
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                SeedPower promotes healthier learning environments and thriving
                communities by improving access to water, providing sanitation
                facilities and promoting good hygiene practices across both school
                campuses and their surrounding communities.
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

          <ul className="m-0 grid list-none gap-4 p-0">
            {campusWater.map((campus) => (
              <li
                key={campus.id}
                className="grid gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5 tablet:grid-cols-[0.8fr_1.2fr] tablet:items-center tablet:gap-10 tablet:p-7"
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
                <dl className="m-0 grid grid-cols-2 gap-3">
                  {campus.measures.map((measure) => (
                    <div
                      key={measure.label}
                      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4"
                    >
                      <dt className="mb-2 font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                        {measure.label}
                      </dt>
                      <dd className="m-0 font-[var(--font-heading)] text-3xl font-bold leading-none text-[var(--color-brand)] tablet:text-4xl">
                        {measure.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 rounded-[var(--radius-md)] border-l-4 border-[var(--color-brand)] bg-[var(--color-brand-surface)] p-5 tablet:grid-cols-[0.8fr_1.2fr] tablet:items-center tablet:gap-10 tablet:p-7">
            <Heading
              variant="h3"
              className="mb-0 text-[var(--color-text-primary)]"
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
        background="white"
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
                className="mb-6 text-[var(--color-text-secondary)]"
              >
                SeedPower’s sustainable food and agriculture project continues
                to expand and develop, with a focus on improving nutrition,
                strengthening food security and empowering local communities.
                The project aims to provide nutritious meals for learners at both
                campuses while equipping community members with practical
                agricultural skills.
              </Text>
              <Heading
                variant="h3"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Food Project Components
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
        background="warm"
        aria-labelledby="guest-house-heading"
        id="guest-house"
      >
        <Container>
          <div className="grid items-center gap-8 tablet:grid-cols-2 tablet:gap-10 desktop:gap-16">
            <ProgrammeImagePlaceholder
              label="Guest house construction photography placeholder"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)] desktop:order-2"
            />
            <div className="desktop:order-1">
              <Heading
                variant="h2"
                id="guest-house-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                SeedPower Guest House – A Sustainability Initiative
              </Heading>
              <Text
                variant="body-lg"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                SeedPower is constructing a guest house as part of its long-term
                sustainability strategy, designed to generate a reliable source
                of income to support teachers’ salaries and ongoing operational
                expenses.
              </Text>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                This initiative aims to strengthen the Foundation’s financial
                resilience, reduce its dependence on donations alone and ensure
                the continuity of its educational and community programmes. By
                investing in sustainable income-generating projects, SeedPower
                seeks to secure a more financially stable future while
                continuing to transform the lives of vulnerable children and
                their communities.
              </Text>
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
            <ProgrammeImagePlaceholder
              label="Community outreach photography placeholder"
              imageSrc="/images/programmes/outreach-food-distribution.jpg"
              imageAlt="A community member receives food during an outreach."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)] desktop:order-1"
            />
            <div className="desktop:order-2">
              <Heading
                variant="h2"
                id="community-outreach-heading"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                Community Outreach Initiatives
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                Guided by Christ’s love and a commitment to compassionate
                service, SeedPower extends its impact beyond the classroom,
                reaching vulnerable communities both locally and in underserved
                regions such as Turkana.
              </Text>
            </div>
          </div>

          <Text
            variant="body-lg"
            className="mb-5 text-[var(--color-text-secondary)]"
          >
            Our community outreach initiatives focus on addressing immediate
            needs while promoting long-term well-being, dignity and community
            resilience through:
          </Text>

          <ul
            className="m-0 grid list-none gap-4 p-0 tablet:grid-cols-2"
            aria-label="Community outreach initiatives"
          >
            {outreachInitiatives.map((initiative) => (
              <li
                key={initiative.id}
                className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5"
              >
                <Heading
                  variant="h3"
                  className="mb-2 text-[var(--color-text-primary)]"
                >
                  {initiative.title}
                </Heading>
                <Text
                  variant="body"
                  className="text-[var(--color-text-secondary)]"
                >
                  {initiative.description}
                </Text>
              </li>
            ))}
          </ul>

          <Text
            variant="body-lg"
            className="mt-6 text-[var(--color-text-secondary)]"
          >
            Through these initiatives, SeedPower seeks to restore hope, improve
            quality of life and empower communities to build a more sustainable
            future, demonstrating God’s love through practical and meaningful
            acts of service
          </Text>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="other-programs-cta-heading"
        heading="Support SeedPower’s Work"
        description="Your support helps SeedPower continue education and supporting programmes for children and communities."
        buttonLabel="Donate Now"
        buttonHref="/give/donate"
      />
    </div>
  );
}
