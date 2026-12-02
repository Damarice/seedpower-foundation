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
      background="brand"
      aria-labelledby="get-involved-heading"
    >
      <Container>
        <h2
          id="get-involved-heading"
          className="mb-3 font-[var(--font-heading)] text-2xl font-bold text-white tablet:text-3xl"
        >
          Get Involved
        </h2>
        <p className="mb-8 max-w-[680px] font-[var(--font-body)] text-base text-white/85 tablet:mb-10">
          Support children’s learning and the communities around their schools.
        </p>
        <div
          className="grid grid-cols-1 tablet:grid-cols-3 gap-8 tablet:gap-12"
        >
          {columns.map((column, index) => (
            <div
              key={index}
              className="group flex flex-col items-center gap-4 text-center"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition-transform duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:scale-105 motion-reduce:transition-none"
                aria-hidden="true"
              >
                {column.icon}
              </div>

              <h3
                className="font-[var(--font-heading)] text-[20px] font-semibold text-white"
              >
                {column.title}
              </h3>

              <p className="max-w-[300px] font-[var(--font-body)] text-[15px] text-white/85">
                {column.description}
              </p>

              <ButtonLink
                href={column.href}
                variant="ghost"
                size="default"
                className="!border-white !text-white hover:!bg-white/10 active:!bg-white/20"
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
