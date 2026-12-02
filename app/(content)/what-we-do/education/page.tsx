/**
 * Education — /what-we-do/education
 *
 * Content sourced from:
 *   - docs/content/page-what-we-do.html (verbatim campus descriptions)
 *   - docs/research/full-website-discovery-report.md (page 4, 4a)
 *   - docs/research/content-verification-and-sitemap.md (page 4a)
 *
 * The combined figure reflects the campus enrolment figures supplied by
 * SeedPower: 225 students in Oyugis and 185 in Nyakach.
 *
 * Architecture v1.2 — Sections 5.1, 11.1, 13 (Phase 6).
 * Visual Design Direction v2.0.
 */
import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import {
  ProgrammeImagePlaceholder,
  ProgrammePageCta,
  ProgrammePageHero,
} from '@/components/sections/ProgrammePageSections';

const campuses = [
  {
    id: 'oyugis',
    name: 'Oyugis Campus',
    established: 'January 2019',
    pupils: '225 students',
    location: 'Oyugis community, Kenya',
    imageLoading: 'eager',
    imageLabel: 'Oyugis education campus photography placeholder',
    imageSrc: '/images/programmes/oyugis-campus-students-new.jpg',
    imageAlt: 'Pupils gather outside SeedPower School at the Oyugis Campus.',
    description:
      'SeedPower School Oyugis Campus offers education to vulnerable children, children at risk, and children with special needs in the Oyugis community. SeedPower educates, equips, and empowers these children to become Godly leaders and agents of community transformation.',
  },
  {
    id: 'nyakach',
    name: 'Nyakach Campus',
    subtitle: 'Grinnell Family Campus',
    established: '2021',
    pupils: '185 students',
    location: 'Nyakach community, Kenya',
    imageLoading: 'lazy',
    imageLabel: 'Nyakach education campus photography placeholder',
    imageSrc: '/images/programmes/grinnell-family-campus-students.jpg',
    imageAlt: 'Pupils gather outside the Grinnell Family Campus in Nyakach.',
    description:
      'SeedPower School GF Campus was established in 2021 to offer education to vulnerable children, children at risk, and children with special needs in the Nyakach community.',
  },
] as const;

export const metadata: Metadata = {
  title: 'Education',
  description:
    'School-based education, inclusive learning and teacher development for vulnerable children and children with special needs.',
  alternates: { canonical: '/what-we-do/education' },
  openGraph: {
    title: 'Education | SeedPower Foundation',
    description:
      'School-based education, inclusive learning and teacher development for children with special needs and vulnerable children in Kenya.',
    url: '/what-we-do/education',
    type: 'website',
  },
};

export default function EducationPage() {
  return (
    <>
      <ProgrammePageHero
        headingId="education-heading"
        title="Education"
        description="SeedPower’s Oyugis and Nyakach campuses provide education for vulnerable children, children at risk, and children with special needs."
        imageLabel="SeedPower education campuses photography placeholder"
        imageSrc="/images/programmes/education-school-gathering.jpg"
        imageLoading="eager"
        imageAlt="Pupils and staff gather at a SeedPower education campus."
      />

      <Section background="white" aria-labelledby="campuses-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'campuses-heading', label: 'Our Campuses' },
              { id: 'teacher-development-heading', label: 'Teacher Development' },
            ]}
          />
          <div className="mb-10 flex flex-col gap-4 tablet:mb-12 tablet:flex-row tablet:items-end tablet:justify-between">
            <Heading
              variant="h2"
              id="campuses-heading"
              className="text-[var(--color-text-primary)]"
            >
              Our Campuses
            </Heading>
            <div className="flex gap-6 font-[var(--font-body)] text-[var(--color-text-secondary)]">
              <p className="mb-0"><strong className="font-[var(--font-heading)] text-3xl text-[var(--color-brand)]">225</strong> Oyugis students</p>
              <p className="mb-0"><strong className="font-[var(--font-heading)] text-3xl text-[var(--color-brand)]">185</strong> Nyakach students</p>
            </div>
          </div>

          <div className="space-y-12 tablet:space-y-16">
            {campuses.map((campus) => {
              const isReversed = campus.id === 'nyakach';

              return (
                <article
                  key={campus.id}
                  className="grid items-center gap-6 tablet:grid-cols-2 tablet:gap-10 desktop:gap-16"
                >
                  <ProgrammeImagePlaceholder
                    label={campus.imageLabel}
                    imageSrc={campus.imageSrc}
                    imageAlt={campus.imageAlt}
                    imageSizes="(max-width: 767px) 100vw, 50vw"
                    imageLoading={campus.imageLoading}
                    className={`relative aspect-[4/3] w-full rounded-[var(--radius-md)] ${
                      isReversed ? 'tablet:order-2' : ''
                    }`}
                  />
                  <div className={isReversed ? 'tablet:order-1' : ''}>
                    <Heading
                      variant="h3"
                      className="mb-1 text-[var(--color-brand)]"
                    >
                      {campus.name}
                    </Heading>
                    {'subtitle' in campus && (
                      <p className="mb-3 font-[var(--font-body)] text-sm text-[var(--color-text-secondary)]">
                        {campus.subtitle}
                      </p>
                    )}
                    <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3 desktop:grid-cols-3">
                      <div>
                        <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                          Established
                        </dt>
                        <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                          {campus.established}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                          Pupils
                        </dt>
                        <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                          {campus.pupils}
                        </dd>
                      </div>
                      <div className="col-span-2 desktop:col-span-1">
                        <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                          Location
                        </dt>
                        <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                          {campus.location}
                        </dd>
                      </div>
                    </dl>
                    <Text
                      variant="body"
                      className="text-[var(--color-text-secondary)]"
                    >
                      {campus.description}
                    </Text>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section
        background="warm"
        aria-labelledby="teacher-development-heading"
        id="teacher-development"
      >
        <Container>
          <div className="mb-8 max-w-[760px] tablet:mb-10">
            <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
              Inclusive education
            </p>
            <Heading
              variant="h2"
              id="teacher-development-heading"
              className="mb-4 text-[var(--color-text-primary)]"
            >
              Teacher Development
            </Heading>
            <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
              In partnership with Little Light House USA, SeedPower trains
              teachers and community stakeholders in special needs education
              methodology, supporting holistic education for all children.
            </Text>
          </div>

          <div className="grid gap-8 desktop:grid-cols-[0.7fr_1.3fr] desktop:gap-16">
            <div className="border-t border-[var(--color-border)] pt-5">
              <Heading
                variant="h3"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Training reach
              </Heading>
              <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
                1,738 individuals reached across all 47 counties in Kenya.
              </Text>
            </div>
            <div>
              <Heading
                variant="h3"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Who the training reaches
              </Heading>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 tablet:grid-cols-2">
                {[
                  'Special Needs and ECDE teachers',
                  'Social workers',
                  'Parents of children with special needs',
                  'Community leaders',
                  'Community-based organisations (CBOs)',
                ].map((category) => (
                  <li
                    key={category}
                    className="border-t border-[var(--color-border)] py-3"
                  >
                    <Text variant="body-sm" className="text-[var(--color-text-primary)]">
                      {category}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-6 border-t border-[var(--color-border)] pt-8 tablet:grid-cols-2 tablet:gap-10 desktop:mt-12 desktop:gap-16">
            <ProgrammeImagePlaceholder
              label="Teacher conference photography placeholder"
              imageSrc="/images/programmes/teacher-conference-activity.jpg"
              imageAlt="Participants work through an activity at a teacher-development conference."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
            <div>
              <p className="mb-2 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-brand)]">
                Kisumu, Kenya
              </p>
              <Heading
                variant="h3"
                className="mb-4 text-[var(--color-text-primary)]"
              >
                International Conference — January 2022
              </Heading>
              <Text
                variant="body"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                In partnership with Little Light House, SeedPower held its
                second International Conference on 6–7 January 2022.
              </Text>
              <Text
                variant="body"
                className="mb-4 text-[var(--color-text-secondary)]"
              >
                It was attended by 305 special needs and ECDE teachers from
                across Kenya’s 47 counties, as well as social workers, parents
                of children with special needs, and community leaders from
                Kisumu and Homabay counties.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                The conference focused on helping education stakeholders
                support vulnerable children and children with special needs.
              </Text>
            </div>
          </div>
        </Container>
      </Section>

      <ProgrammePageCta
        headingId="education-cta-heading"
        heading="Support Education"
        description="Your support helps provide school-based education and inclusive learning opportunities for vulnerable children in Kenya."
        buttonLabel="Donate Now"
        buttonHref="/give/donate"
      />
    </>
  );
}
