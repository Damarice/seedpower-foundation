/**
 * ProgrammeGridSection — homepage "What We Do" programme grid.
 * Visual Design Direction v2.0 — Section 3.2 (Homepage Section 5).
 * Architecture v1.2 — Phase 5 deliverables.
 */
import React from 'react';
import { Container } from '@/components/layout/Container';
import { ProgrammeCard, type ProgrammeCardProps } from '@/components/composite/ProgrammeCard';
import { ButtonLink } from '@/components/ui/ButtonLink';

interface ProgrammeGridSectionProps {
  /** Section heading */
  heading: string;
  /** Optional subheading content */
  subheading?: React.ReactNode;
  /** Array of programmes to display (up to 6 on homepage) */
  programmes: ProgrammeCardProps[];
  /** Optional "View all" link */
  viewAllHref?: string;
}

export function ProgrammeGridSection({
  heading,
  subheading,
  programmes,
  viewAllHref,
}: ProgrammeGridSectionProps) {
  return (
    <section
      aria-labelledby="programmes-heading"
      className="bg-[var(--color-bg-soft)] py-10 tablet:py-14 desktop:py-16"
    >
      <Container>
        <div className="mb-8 tablet:mb-10 desktop:mb-12">
          <h2
            id="programmes-heading"
            className="mb-6 font-[var(--font-heading)] text-[length:var(--text-h2)] font-bold leading-[var(--text-h2--lh)] text-[var(--color-text-primary)] tablet:mb-8"
          >
            {heading}
          </h2>
          {subheading && (
            <div className="grid max-w-[1120px] gap-5 font-[var(--font-body)] text-[length:var(--text-body)] leading-[var(--text-body--lh)] text-[var(--color-text-secondary)] tablet:gap-6 desktop:grid-cols-3 desktop:gap-x-8">
              {subheading}
            </div>
          )}
        </div>

        {/* Programme grid */}
        <div
          className="grid grid-cols-1 items-start gap-6 tablet:grid-cols-2 tablet:gap-8"
        >
          {programmes.map((programme) => (
            <ProgrammeCard key={programme.href} {...programme} />
          ))}
        </div>

        {/* Optional "View all" button */}
        {viewAllHref && (
          <div className="mt-8 tablet:mt-10">
            <ButtonLink href={viewAllHref} variant="ghost" size="default">
              View All Programmes
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  );
}
