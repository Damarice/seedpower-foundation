/**
 * Donate — /give/donate
 * 301 redirect from /ways-to-donate/donate/ is already live in next.config.ts.
 *
 * Content sourced from:
 *   - docs/content/page-ways-to-donate-donate.html (HTML snapshot, ID 949)
 *   - docs/research/full-website-discovery-report.md (page 16)
 *   - docs/research/content-verification-and-sitemap.md (page 16)
 *
 * Phase 6 boundary: This page provides donation information and links to
 * the external NeonCRM donation platform. It does NOT embed a donation form
 * or process payments. NeonCRM integration is a Phase 7 deliverable
 * (Architecture v1.2 Section 13, Phase 7: "NeonCRM donation form integration
 * on /give/donate").
 *
 * NeonCRM primary URL: https://btgii.app.neoncrm.com/forms/seedpower
 *   — confirmed in discovery report and all source pages.
 *
 * Architecture v1.2 — Sections 5.1, 7.2, 11.1, 13 (Phase 6).
 * Visual Design Direction v2.0 — Sections 1–3.
 */
import type { Metadata } from 'next';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/ui/Typography';
import { ExternalLink } from '@/components/primitives/ExternalLink';
import { ProgrammeImagePlaceholder } from '@/components/sections/ProgrammePageSections';

export const metadata: Metadata = {
  title: 'Fundraise/Donate',
  description:
    'Fundraise for textbook drives, teacher health cover, staff salaries, and the Grinnell Family Campus classroom project.',
  alternates: { canonical: '/give/donate' },
  openGraph: {
    title: 'Fundraise/Donate | SeedPower Foundation',
    description:
      'Support special projects that serve vulnerable children and families through SeedPower Foundation.',
    url: '/give/donate',
    type: 'website',
  },
};

const fundraisingProjects = [
  {
    title: 'Text Book Drive',
    category: 'Learning Resources',
    description:
      'Help supply a student at SeedPower with three course books. We have over 375 students at our SeedPower school campuses. Each student needs three textbooks for their studies. Every gift of $25 will help supply another student with what is needed to learn effectively.',
  },
  {
    title: 'Teacher Health Cover',
    category: 'Staff Wellbeing',
    description:
      'Provide one month of medical insurance for a teacher at $63 per month.',
  },
  {
    title: 'Staff Salaries',
    category: 'School Operations',
    description:
      'We are raising funds to help pay our teachers and assistant teachers in the two campuses of SeedPower Education Center. 19 teachers earn $400 per month, and 6 teacher assistants earn $200 per month.',
  },
  {
    title: 'SeedPower School - Grinnell Family Campus, Nyakach',
    category: 'Campus Development',
    description:
      'Help build a safe, bright classroom for Grade 6 learners. The $6,870 project will provide construction, desks and chairs, a blackboard, books, doors, and windows.',
  },
] as const;

function ProjectIcon({ index }: { index: number }) {
  const paths = [
    'M3.75 5.25h16.5v13.5H3.75zM7.5 8.25h9M7.5 12h9M7.5 15.75h5.25',
    'M12 21a9 9 0 100-18 9 9 0 000 18zm0-13v4l3 2',
    'M4.5 20.25h15M6.75 20.25V9.75h10.5v10.5M9 9.75V6h6v3.75M9 13.5h6M9 17.25h6',
    'M3 21h18M5.25 21V8.25L12 3l6.75 5.25V21M9 21v-6h6v6',
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <path d={paths[index]} />
    </svg>
  );
}

export default function DonatePage() {
  return (
    <>
      <Section
        background="brand"
        aria-labelledby="fundraise-heading"
        className="relative isolate flex min-h-[360px] items-center overflow-hidden py-12 tablet:min-h-[420px] tablet:py-16 desktop:min-h-[460px] desktop:py-20"
      >
        <ProgrammeImagePlaceholder
          label="Donation support for SeedPower communities"
          imageSrc="/images/programmes/community-food-assistance.jpg"
          imageAlt="Community members receive relief food during an outreach."
          imageLoading="eager"
          className="absolute inset-0 z-0 rounded-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#211f20]/75 via-[#211f20]/65 via-65% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(33,31,32,0.3),transparent_58%)]"
        />
        <Container>
          <div className="relative z-20 max-w-[680px]">
            <Heading
              variant="hero"
              id="fundraise-heading"
              className="mb-4 text-white"
            >
              Fundraise on Special Projects
            </Heading>
            <Text variant="body-lg" className="max-w-[620px] text-white/90">
              Put the fun into fundraising while helping vulnerable children,
              children at risk, and their families.
            </Text>
          </div>
        </Container>
      </Section>

      <Section background="white" aria-labelledby="fundraise-introduction-heading">
        <Container>
          <div className="grid gap-5 tablet:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] tablet:gap-10 desktop:gap-16">
            <div>
              <Heading
                variant="h2"
                id="fundraise-introduction-heading"
                className="mb-5 text-[var(--color-brand)]"
              >
                Fundraise for SeedPower
              </Heading>
              <ProgrammeImagePlaceholder
                label="SeedPower classroom fundraising photography"
                imageSrc="/images/programmes/inclusive-classroom-support.jpg"
                imageAlt="A teacher supports pupils with classroom learning materials."
                imageSizes="(max-width: 767px) 100vw, 40vw"
                className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
              />
            </div>
            <div className="max-w-[760px] space-y-4">
              <Text variant="body-lg" className="text-[var(--color-text-primary)]">
                We want you to enjoy your event and make memories while you
                campaign to help vulnerable children at risk and their families
                eradicate poverty.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                Every single penny you raise for SeedPower counts. Your fundraiser
                supports our projects and raises awareness of the work we do.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                However you choose to raise money for SeedPower, we are here to
                support you every step of the way.
              </Text>
              <div className="border-t border-[var(--color-border)] pt-5">
                <Heading
                  variant="h3"
                  id="donate-now-heading"
                  className="mb-2 text-[var(--color-brand)]"
                >
                  Make a Secure Donation
                </Heading>
                <Text
                  variant="body"
                  className="text-[var(--color-text-secondary)]"
                >
                  Donations are processed securely through SeedPower Foundation&apos;s
                  online giving platform.
                </Text>
                <ExternalLink
                  href="https://btgii.app.neoncrm.com/forms/seedpower"
                  className="mt-4 inline-flex min-h-[var(--touch-target-min)] items-center justify-center gap-3 rounded-full bg-[var(--color-brand)] px-6 py-3 text-base font-semibold text-white no-underline shadow-[var(--shadow-card)] transition-colors duration-[var(--transition-std)] hover:bg-[var(--color-brand-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-brand)] focus-visible:outline-offset-[var(--focus-ring-offset)]"
                  aria-label="Donate to SeedPower Foundation via our secure giving platform (opens in new tab)"
                >
                  Donate Now
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M5 3h8v8M13 3 6.5 9.5M11 9v4H3V5h4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </ExternalLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="white" aria-labelledby="fundraising-projects-heading">
        <Container>
          <div className="mb-8 max-w-[760px]">
            <Heading
              variant="h2"
              id="fundraising-projects-heading"
              className="mb-3 text-[var(--color-text-primary)]"
            >
              Projects to Fund
            </Heading>
            <Text
              variant="body-lg"
              className="text-[var(--color-text-secondary)]"
            >
              We want you to enjoy your fundraiser and make memories while
              raising support for vulnerable children and families. Choose a
              special project to fund through SeedPower Foundation&apos;s secure
              giving platform.
            </Text>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 tablet:grid-cols-2 desktop:gap-6">
            {fundraisingProjects.map((project, index) => (
              <li
                key={project.title}
                className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] shadow-[0_8px_28px_rgba(33,31,32,0.06)] transition-[transform,box-shadow,border-color] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-2 [@media(hover:hover)]:hover:border-[var(--color-brand)]/50 [@media(hover:hover)]:hover:shadow-[0_18px_44px_rgba(45,80,22,0.14)] motion-reduce:transition-none"
              >
                <div className="h-1.5 w-full bg-[linear-gradient(90deg,var(--color-brand),#d9a441)]" />
                <div className="flex flex-1 flex-col p-6 tablet:p-7">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-brand-surface)] text-[var(--color-brand)] transition-[transform,background-color,color] duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:rotate-3 [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:bg-[var(--color-brand)] [@media(hover:hover)]:group-hover:text-white motion-reduce:transition-none">
                      <ProjectIcon index={index} />
                    </div>
                    <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-1.5 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                      {project.category}
                    </span>
                  </div>
                  <Heading
                    variant="h3"
                    className="mb-3 text-[var(--color-text-primary)]"
                  >
                    {project.title}
                  </Heading>
                  <Text
                    variant="body"
                    className="mb-6 flex-1 text-[var(--color-text-secondary)]"
                  >
                    {project.description}
                  </Text>
                  <ExternalLink
                    href="https://btgii.app.neoncrm.com/forms/seedpower"
                    className="group/button inline-flex min-h-[var(--touch-target-min)] items-center justify-between gap-4 rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-bold text-white no-underline shadow-[0_6px_18px_rgba(45,80,22,0.18)] transition-[transform,background-color,box-shadow] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:bg-[var(--color-brand-hover)] [@media(hover:hover)]:hover:shadow-[0_10px_24px_rgba(45,80,22,0.24)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-brand)] focus-visible:outline-offset-4"
                    aria-label={`Donate to ${project.title} (opens in new tab)`}
                  >
                    <span>Support this project</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-[var(--transition-std)] [@media(hover:hover)]:group-hover/button:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </ExternalLink>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

    </>
  );
}
