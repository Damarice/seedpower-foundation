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
      className="bg-[var(--color-bg-warm)] py-16 tablet:py-20 desktop:py-24"
    >
      <Container>
        <div className="mb-12 border-t border-[var(--color-border)] pt-7 tablet:mb-14 desktop:mb-16 desktop:pt-9">
          <p className="mb-4 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-brand)]">
            Our work
          </p>
          <h2
            id="programmes-heading"
            className="mb-7 max-w-[780px] font-[var(--font-heading)] text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-[-0.035em] text-[var(--color-text-primary)] tablet:mb-9"
          >
            {heading}
          </h2>
          {subheading && (
            <div className="grid max-w-none gap-5 font-[var(--font-body)] text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)] tablet:gap-6 desktop:grid-cols-[1.05fr_0.95fr] desktop:gap-x-16 desktop:gap-y-0">
              {subheading}
            </div>
          )}
        </div>

        {/* Programme grid */}
        <div
          className="grid grid-cols-1 items-stretch gap-6 tablet:grid-cols-2 tablet:gap-8 desktop:grid-cols-[1.18fr_0.82fr]"
        >
          {programmes.map((programme, index) => (
            <ProgrammeCard
              key={programme.href}
              {...programme}
              className={[
                programme.className,
                index % 3 === 0
                  ? 'border-t-4 border-t-[var(--color-accent-green)]'
                  : index % 3 === 1
                    ? 'border-t-4 border-t-[var(--color-accent-gold)]'
                    : 'border-t-4 border-t-[var(--color-accent-red)]',
              ].filter(Boolean).join(' ')}
            />
          ))}
        </div>

        {/* Optional "View all" button */}
        {viewAllHref && (
          <div className="mt-10 flex justify-center tablet:mt-12">
            <ButtonLink
              href={viewAllHref}
              variant="ghost"
              size="default"
              className="!rounded-full"
            >
              View All Programmes
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  );
}
