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
    <div className="what-we-do-page">
      <ProgrammePageHero
        headingId="education-heading"
        title="Education"
        description="SeedPower’s Oyugis and Nyakach campuses provide education for vulnerable children, children at risk, and children with special needs."
        action={{ href: '#campuses-heading', label: 'Our Campuses' }}
        imageLabel="SeedPower education campuses photography placeholder"
        imageSrc="/images/programmes/education-school-gathering.jpg"
        imageLoading="eager"
        imageAlt="Pupils and staff gather at a SeedPower education campus."
      />

      <Section background="soft" aria-labelledby="campuses-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'campuses-heading', label: 'Our Campuses' },
              { id: 'teacher-development-heading', label: 'Teacher Development' },
            ]}
          />
          <div className="mb-8 grid gap-6 tablet:mb-10 tablet:grid-cols-[1fr_auto] tablet:items-end">
            <Heading
              variant="h2"
              id="campuses-heading"
              className="text-[var(--color-text-primary)]"
            >
              Our Campuses
            </Heading>
            <div className="grid grid-cols-2 gap-3 font-[var(--font-body)] text-[var(--color-text-secondary)] tablet:min-w-[360px] tablet:gap-4">
              <p className="mb-0 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-page)] px-4 py-3">
                <strong className="block font-[var(--font-heading)] text-3xl leading-none text-[var(--color-brand)] tablet:text-4xl">225</strong>
                {' '}
                <span className="text-sm">Oyugis students</span>
              </p>
              <p className="mb-0 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-page)] px-4 py-3">
                <strong className="block font-[var(--font-heading)] text-3xl leading-none text-[var(--color-brand)] tablet:text-4xl">185</strong>
                {' '}
                <span className="text-sm">Nyakach students</span>
              </p>
            </div>
          </div>

          <div className="grid gap-8 desktop:gap-12">
            {campuses.map((campus) => {
              const imageOnRight = campus.id === 'nyakach';

              return (
                <article
                  key={campus.id}
                  className="grid items-center gap-6 border-t border-[var(--color-border)] pt-8 first:border-t-0 first:pt-0 desktop:grid-cols-2 desktop:gap-14"
                >
                  <ProgrammeImagePlaceholder
                    label={campus.imageLabel}
                    imageSrc={campus.imageSrc}
                    imageAlt={campus.imageAlt}
                    imageSizes="(max-width: 767px) 100vw, 50vw"
                    imageLoading={campus.imageLoading}
                    className={`relative aspect-[4/3] w-full rounded-[var(--radius-md)] ${imageOnRight ? 'desktop:order-2' : ''}`}
                  />
                  <div className={imageOnRight ? 'desktop:order-1' : ''}>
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
                    <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[var(--color-border)] py-4 tablet:grid-cols-3">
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
                      <div className="col-span-2 tablet:col-span-1">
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
          <div className="mb-10 grid items-center gap-8 tablet:mb-12 desktop:grid-cols-2 desktop:gap-14">
            <ProgrammeImagePlaceholder
              label="Teacher development workshop"
              imageSrc="/images/programmes/teacher-development-workshop.jpg"
              imageAlt="Teachers participate in a teacher development workshop."
              imageSizes="(max-width: 767px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
            />
            <div>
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
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                In partnership with Little Light House USA and other like-minded
                organizations, SeedPower equips teachers and community stakeholders
                with the knowledge and practical skills needed to deliver inclusive,
                holistic education that nurtures the unique potential of every child.
              </Text>
            </div>
          </div>

          <div className="grid gap-5 desktop:grid-cols-2 desktop:gap-6">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 tablet:p-8">
              <Heading
                variant="h3"
                className="mb-4 max-w-[520px] text-[var(--color-text-primary)]"
              >
                Training Impact Through Conferences and Workshops
              </Heading>
              <Text variant="body-lg" className="text-[var(--color-text-secondary)]">
                Through its partnership with Little Light House USA, SeedPower has
                trained and empowered{' '}
                <strong className="font-[var(--font-heading)] text-2xl text-[var(--color-brand)]">
                  3,238
                </strong>{' '}
                education and community stakeholders across all 47 counties in
                Kenya and beyond into East Africa. These initiatives strengthen
                inclusive education practices, build professional capacity and
                foster supportive learning environments where every child can thrive.
              </Text>
            </div>
            <div className="flex items-center rounded-[var(--radius-lg)] border-l-4 border-[var(--color-brand)] bg-[var(--color-brand-surface)] p-6 tablet:p-8">
              <Text variant="body-lg" className="text-[var(--color-text-primary)]">
                The training brings together key stakeholders across the inclusive
                education ecosystem, equipping educators, parents, social workers,
                community leaders and organisations to collectively support the
                learning, development and well-being of every child.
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
    </div>
  );
}
