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
      className="relative isolate overflow-hidden py-16 tablet:py-20 desktop:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 h-36 w-[42%] bg-[var(--color-accent-gold)]/25"
      />
      <Container>
        <div className="mb-10 grid gap-5 border-b border-[var(--color-border)] pb-8 tablet:mb-12 tablet:grid-cols-[1fr_0.75fr] tablet:items-end desktop:pb-10">
          <div>
            <p className="mb-3 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-brand)]">
              Take part
            </p>
            <h2
              id="get-involved-heading"
              className="mb-0 font-[var(--font-heading)] text-[length:var(--text-h1)] font-bold leading-[1.05] tracking-[-0.035em] text-[var(--color-text-primary)]"
            >
              Get Involved
            </h2>
          </div>
          <p className="mb-0 max-w-[560px] font-[var(--font-body)] text-base leading-relaxed text-[var(--color-text-secondary)]">
            Support children’s learning and the communities around their schools.
          </p>
        </div>
        <div
          className="grid grid-cols-1 items-stretch gap-5 tablet:grid-cols-3 tablet:gap-6 desktop:gap-8"
        >
          {columns.map((column, index) => (
            <div
              key={index}
              className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 text-left shadow-[0_8px_24px_rgba(33,31,32,0.06)] transition-[transform,background-color,box-shadow] duration-[var(--transition-std)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgba(33,31,32,0.12)] motion-reduce:transition-none tablet:p-7 desktop:p-8"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none ${
                  index % 3 === 0
                    ? 'bg-[var(--color-accent-green)] text-white'
                    : index % 3 === 1
                      ? 'bg-[var(--color-accent-gold)] text-[var(--color-accent-navy)]'
                      : 'bg-[var(--color-accent-red)] text-white'
                }`}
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
                    ? '!border-[var(--color-brand)] !bg-[var(--color-brand)] !text-white !shadow-sm hover:!border-[var(--color-brand-hover)] hover:!bg-[var(--color-brand-hover)]'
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

export function GetInvolvedChoices() {
  const choices = [
    {
      title: 'Donate',
      description:
        'Support children and families through fundraising and secure donations.',
      href: '/give/donate',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-8 w-8" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
    },
    {
      title: 'Pray',
      description:
        'Partner with us in prayer for learners, leaders, programmes, and communities.',
      href: '/get-involved/pray',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-8 w-8" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 11.25v-2.1a4.5 4.5 0 019 0v2.1m-7.5 0h6m-7.5 0v6.75m9-6.75v6.75M12 3.75v7.5m-3.75 3.75h7.5" />
        </svg>
      ),
    },
    {
      title: 'Volunteer',
      description:
        'Share your time and skills through education and community outreach.',
      href: '/get-involved/volunteer',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-8 w-8" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.941 3.199l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      ),
    },
  ] as const;

  return (
    <Section background="soft" aria-labelledby="get-involved-choices-heading">
      <Container>
        <h2
          id="get-involved-choices-heading"
          className="mb-8 font-[var(--font-heading)] text-[length:var(--text-h2)] font-bold text-[var(--color-text-primary)] tablet:mb-10"
        >
          Get Involved
        </h2>
        <div className="grid grid-cols-1 gap-5 tablet:grid-cols-3 tablet:gap-6">
          {choices.map((choice) => (
            <div
              key={choice.title}
              className="flex h-full flex-col items-start rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 shadow-[0_8px_24px_rgba(33,31,32,0.06)]"
            >
              <div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-brand-surface)] text-[var(--color-brand)]"
                aria-hidden="true"
              >
                {choice.icon}
              </div>
              <h3 className="mb-2 font-[var(--font-heading)] text-[20px] font-semibold text-[var(--color-text-primary)]">
                {choice.title}
              </h3>
              <p className="mb-5 flex-1 font-[var(--font-body)] text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {choice.description}
              </p>
              <ButtonLink href={choice.href} variant="ghost" size="default" className="mt-auto !rounded-full !border-[var(--color-brand)] !text-[var(--color-brand)]">
                {choice.title}
              </ButtonLink>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
