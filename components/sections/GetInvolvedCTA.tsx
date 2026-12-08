/**
 * GetInvolvedCTA — homepage "Get Involved" CTA section.
 * Visual Design Direction v2.0 — Section 3.2 (Homepage Section 7).
 * Architecture v1.2 — Phase 5 deliverables.
 * 
 * Three equal columns: Donate, Volunteer, Sponsor a Child.
 * Each with icon, heading, description, and white ghost button.
 */
import React from 'react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

interface GetInvolvedColumn {
  /** Column title */
  title: string;
  /** One-sentence description */
  description: string;
  /** Link destination */
  href: string;
  /** Button text */
  buttonText: string;
  /** SVG icon (inline) */
  icon: React.ReactNode;
}

interface GetInvolvedCTAProps {
  columns: [GetInvolvedColumn, GetInvolvedColumn, GetInvolvedColumn];
}

export function GetInvolvedCTA({ columns }: GetInvolvedCTAProps) {
  return (
    <Section
      background="soft"
      aria-labelledby="get-involved-heading"
      className="py-16 tablet:py-20 desktop:py-24"
    >
      <Container>
        <h2
          id="get-involved-heading"
          className="mb-3 font-[var(--font-heading)] text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-text-primary)] tablet:text-3xl"
        >
          Get Involved
        </h2>
        <p className="mb-10 max-w-[680px] font-[var(--font-body)] text-base leading-relaxed text-[var(--color-text-secondary)] tablet:mb-12">
          Support children’s learning and the communities around their schools.
        </p>
        <div
          className="grid grid-cols-1 items-stretch gap-5 tablet:grid-cols-3 tablet:gap-6 desktop:gap-8"
        >
          {columns.map((column, index) => (
            <div
              key={index}
              className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 text-left shadow-[0_8px_24px_rgba(33,31,32,0.06)] transition-[transform,background-color,box-shadow] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.12)] motion-reduce:transition-none tablet:p-7 desktop:p-8"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-brand-surface)] text-[var(--color-brand)] transition-transform duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none"
                aria-hidden="true"
              >
                {column.icon}
              </div>

              <h3
                className="font-[var(--font-heading)] text-[20px] font-semibold leading-snug text-[var(--color-text-primary)]"
              >
                {column.title}
              </h3>

              <p className="mb-2 font-[var(--font-body)] text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {column.description}
              </p>

              <ButtonLink
                href={column.href}
                variant={index === 0 ? 'primary' : 'ghost'}
                size="default"
                className={`mt-auto !rounded-full ${
                  index === 0
                    ? '!border-[var(--color-brand)] !bg-[var(--color-brand)] !text-white !shadow-sm hover:!bg-[var(--color-brand-hover)]'
                    : '!border-[var(--color-brand)] !text-[var(--color-brand)] hover:!bg-[var(--color-brand-surface)] active:!bg-[var(--color-brand-active-surface)]'
                }`}
              >
                {column.buttonText}
              </ButtonLink>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
