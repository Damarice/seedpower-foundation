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
 * Donation impact tiers ($20/$40/$480) are taken verbatim from the source
 * and represent guidance on how donations are used — not guaranteed outcomes
 * or exchange-rate calculations.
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
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';
import { Heading, Text } from '@/components/ui/Typography';
import { ExternalLink } from '@/components/primitives/ExternalLink';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProgrammeImagePlaceholder } from '@/components/sections/ProgrammePageSections';

export const metadata: Metadata = {
  title: 'Donate',
  description:
    'Support education for vulnerable children and children with special needs in Kenya. Donations also help sustain programmes serving their communities.',
  alternates: { canonical: '/give/donate' },
  openGraph: {
    title: 'Donate | SeedPower Foundation',
    description:
      'Donate to support education for vulnerable children and children with special needs, alongside the community programmes that support them.',
    url: '/give/donate',
    type: 'website',
  },
};

/** Donation impact tiers — taken verbatim from page-ways-to-donate-donate.html */
const donationTiers = [
  { amount: '$20', description: 'Feed a child for a month.' },
  { amount: '$40', description: 'Send a child to school for a month.' },
  { amount: '$480', description: 'Send a child to school for a year.' },
] as const;

const fundraisingProjects = [
  {
    title: 'Text Book Drive',
    description:
      'Help supply a SeedPower student with three course books. Every gift of $25 helps a student receive the textbooks needed to learn effectively.',
  },
  {
    title: 'Teacher Health Cover',
    description:
      'Provide one month of medical insurance for a teacher at $63 per month.',
  },
  {
    title: 'Staff Salaries',
    description:
      'Support staff at the two SeedPower Education campuses: 18 teachers at $400 per month and 5 teacher assistants at $200 per month.',
  },
  {
    title: 'SeedPower School - Grinnell Family Campus, Nyakach',
    description:
      'Help build a safe, bright classroom for Grade 6 learners. The $6,870 project will provide construction, desks and chairs, a blackboard, books, doors, and windows.',
  },
] as const;

export default function DonatePage() {
  return (
    <>
      <Section
        background="brand"
        aria-labelledby="donate-heading"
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
              id="donate-heading"
              className="mb-4 text-white"
            >
              Donate
            </Heading>
            <Text variant="body-lg" className="max-w-[620px] text-white/90">
              A cheerful giver will change the world in a special way.
            </Text>
          </div>
        </Container>
      </Section>

      <Section background="white" aria-labelledby="why-donate-heading">
        <Container>
          <SectionJumpNav
            items={[
              { id: 'why-donate-heading', label: 'Why Give' },
              { id: 'impact-tiers-heading', label: 'Your Gift in Action' },
              { id: 'fundraising-projects-heading', label: 'Projects to Fund' },
              { id: 'other-ways-donate-heading', label: 'Other Ways to Help' },
            ]}
          />
          <div className="grid gap-5 tablet:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] tablet:gap-10 desktop:gap-16">
            <Heading
              variant="h2"
              id="why-donate-heading"
              className="text-[var(--color-brand)]"
            >
              Your Gift Matters
            </Heading>
            <div className="max-w-[760px] space-y-4">
              <Text variant="body-lg" className="text-[var(--color-text-primary)]">
                Your generous gift will bring joy and purpose to the lives of
                vulnerable families and children at risk.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                Whether it&apos;s a one-time donation or a recurring monthly
                contribution, every amount counts. Even a small donation can make
                a big impact on a child&apos;s education and future.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                You may also consider a monthly gift to provide ongoing support
                for vulnerable families throughout the year.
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
                  online giving platform. Click below to make your contribution.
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

      <Section background="warm" aria-labelledby="impact-tiers-heading">
        <Container>
          <div className="mb-8 max-w-[640px]">
            <Heading
              variant="h2"
              id="impact-tiers-heading"
              className="mb-3 text-[var(--color-text-primary)]"
            >
              Your Gift in Action
            </Heading>
            <Text
              variant="body-lg"
              className="text-[var(--color-text-secondary)]"
            >
              Here are some examples of how donations support SeedPower&apos;s
              work.
            </Text>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-0 p-0 tablet:grid-cols-3">
            {donationTiers.map((tier) => (
              <li
                key={tier.amount}
                className="border-t border-[var(--color-border)] py-5 first:border-t-0 tablet:border-t-0 tablet:border-l tablet:pl-6 tablet:first:border-l-0 tablet:first:pl-0"
              >
                <p
                  className="font-[var(--font-heading)] font-bold
                             mb-2 text-[2.5rem] leading-none text-[var(--color-brand)]"
                >
                  {tier.amount}
                </p>
                <Text
                  variant="body"
                  className="max-w-[240px] text-[var(--color-text-secondary)]"
                >
                  {tier.description}
                </Text>
              </li>
            ))}
          </ul>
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
              Choose a project to support through SeedPower Foundation&apos;s secure giving platform.
            </Text>
          </div>
          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 tablet:grid-cols-2 desktop:gap-6">
            {fundraisingProjects.map((project) => (
              <li
                key={project.title}
                className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5 shadow-[var(--shadow-card)] tablet:p-6"
              >
                <Heading
                  variant="h3"
                  className="mb-3 text-[var(--color-brand)]"
                >
                  {project.title}
                </Heading>
                <Text
                  variant="body"
                  className="mb-5 flex-1 text-[var(--color-text-secondary)]"
                >
                  {project.description}
                </Text>
                <ExternalLink
                  href="https://btgii.app.neoncrm.com/forms/seedpower"
                  className="inline-flex min-h-[var(--touch-target-min)] items-center justify-center rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-white no-underline shadow-[var(--shadow-card)] transition-colors duration-[var(--transition-std)] hover:bg-[var(--color-brand-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-brand)] focus-visible:outline-offset-[var(--focus-ring-offset)]"
                  aria-label={`Donate to ${project.title} (opens in new tab)`}
                >
                  Donate
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section background="soft" aria-labelledby="other-ways-donate-heading">
        <Container>
          <div className="grid gap-6 tablet:grid-cols-[minmax(0,1fr)_auto] tablet:items-center tablet:gap-10">
            <div className="max-w-[640px]">
              <Heading
                variant="h2"
                id="other-ways-donate-heading"
                className="mb-3 text-[var(--color-text-primary)]"
              >
                Other Ways to Help
              </Heading>
              <Text
                variant="body-lg"
                className="text-[var(--color-text-secondary)]"
              >
                There are more ways to make a difference for children and
                communities in Kenya.
              </Text>
            </div>
            <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">
              <ButtonLink
                href="/get-involved/sponsor-a-child"
                variant="ghost"
                size="default"
              >
                Sponsor a Child
              </ButtonLink>
              <ButtonLink
                href="/get-involved/volunteer"
                variant="ghost"
                size="default"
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
