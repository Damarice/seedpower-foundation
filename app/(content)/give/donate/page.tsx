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
import { ButtonLink } from '@/components/ui/ButtonLink';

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
    description:
      'Help supply a student at SeedPower with 3 course books.\n\nWe have over 375 students at our SeedPower school campuses. Each student needs three textbooks for their studies. Every gift of $25 will help supply another student with what is needed to learn effectively.',
  },
  {
    title: 'Teacher health cover',
    description:
      'Buy a one month of medical insurance at $63 for a teacher per month.',
  },
  {
    title: 'Staff Salaries',
    description:
      'We are raising funds to help pay our teachers and assistant teachers in the two campuses of SeedPower Education center.\n\n19 Teachers salary @ $400 per month\n6 Teacher assistants @ $200 per month',
  },
  {
    title: 'SeedPower School – Grinnell Family Campus, Nyakach',
    description:
      'Our Grade 6 learners need a makeshift classroom — a safe, bright space where they can learn, grow, and dream. We are raising $6,870 USD to build and fully furnish a new classroom.\n\nYour gift will provide:\n• Construction of the classroom\n• Desks and Chairs\n• Blackboard\n• Books\n• Doors and Windows',
  },
] as const;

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
                label="Fundraise on Special Projects image"
                imageSrc="/images/programmes/fundraise-special-projects.jpg"
                imageAlt="SeedPower Foundation fundraising campaign photograph."
                imageSizes="(max-width: 767px) 100vw, 40vw"
                className="relative aspect-[4/3] w-full rounded-[var(--radius-md)]"
              />
            </div>
            <div className="max-w-[760px] space-y-4">
              <Text variant="body-lg" className="text-[var(--color-text-primary)]">
                We are here to help you put the &lsquo;fun&rsquo; into fundraising.
                We want you to enjoy your event and make memories while you
                campaign to help these vulnerable, children at risk and their
                families eradicate poverty.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                Every single penny you raise for SeedPower counts: not only will
                your fundraiser support our projects, it&apos;ll also raise awareness
                of the work we do.
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                However you choose to raise money for SeedPower, we will be with
                you every step of the way. Don&apos;t forget to drop us an email at{' '}
                <a
                  href="mailto:seedpowerfoundation@gmail.com"
                  className="font-semibold text-[var(--color-brand)] underline underline-offset-4"
                >
                  seedpowerfoundation@gmail.com
                </a>{' '}
                if you have any questions or would like more ideas of things you
                could do, we are more than happy to help!
              </Text>
              <Text variant="body" className="text-[var(--color-text-secondary)]">
                Find out more about SeedPower. Kindly help us raise funds in the
                following areas of needs at SeedPower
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
                  className="mb-5 flex-1 whitespace-pre-line text-[var(--color-text-secondary)]"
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

      <Section background="brand" aria-labelledby="fundraise-together-heading">
        <Container>
          <div className="flex flex-col items-center text-center">
            <Heading
              variant="h2"
              id="fundraise-together-heading"
              className="mb-3 text-white"
            >
              Together we can change the world
            </Heading>
            <Text variant="body-lg" className="mb-6 text-white/90">
              Exploring Potential
            </Text>
            <ButtonLink
              href="/contact"
              variant="ghost"
              size="default"
              className="border-white text-white hover:bg-white/10"
            >
              Join Today
            </ButtonLink>
          </div>
        </Container>
      </Section>

    </>
  );
}
