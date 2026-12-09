/**
 * ContactForm — full contact form component.
 * Level 3 Composite component (Architecture v1.2 Section 4.1).
 *
 * Uses React Hook Form with zodResolver for client-side validation.
 * Schema and type are imported from lib/validation.ts — not duplicated here.
 *
 * Submission target: POST /api/contact (Phase 7C deliverable).
 * API contract (Architecture v1.2 Section 8.2):
 *   Request body: { name, email, subject?, message, honeypot }
 *   Success response: { success: true, message: string }
 *   Error response:   { error: string }
 *   Rate limit:       HTTP 429 with { error: string }
 *   Validation error: HTTP 400 with { error: string }
 *
 * Honeypot: hidden via CSS positioning per Architecture Section 8.4.
 *   Must NOT use display:none or visibility:hidden (detectable by bots).
 *   Field and label carry aria-hidden="true" to suppress screen reader output.
 *
 * Visual Design Direction v2.0 — Section 2.8 (Forms).
 * Architecture v1.2 — Sections 8.1, 8.4, 13.
 */
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@/lib/cn';
import { contactFormSchema, type ContactFormData } from '@/lib/validation';
import { Heading, Text } from '@/components/ui/Typography';

/* ── Shared style helpers ──────────────────────────────────────────── */

/** VDD Section 2.8 — input base styles */
const inputBase = [
  'w-full rounded-[var(--radius-md)] border border-[var(--color-border)]',
  'bg-[var(--color-bg-page)] px-4 py-3.5 text-base text-[var(--color-text-primary)]',
  'placeholder:text-[var(--color-text-placeholder)]',
  'transition-[border-color,box-shadow,background-color] duration-[var(--transition-fast)]',
  'focus:border-[var(--color-brand)] focus:bg-white focus:outline-none',
  'focus:shadow-[0_0_0_4px_rgba(45,80,22,0.12)]',
].join(' ');

const inputError = [
  'border-[var(--color-error)]',
  'focus:border-[var(--color-error)]',
  'focus:shadow-[0_0_0_3px_rgba(185,28,28,0.15)]',
].join(' ');

const labelBase =
  'mb-2 flex items-center justify-between gap-3 text-sm font-semibold text-[var(--color-text-primary)]';

const errorBase = [
  'mt-2 flex items-center gap-2 text-sm text-[var(--color-error)]',
].join(' ');

/* ── ErrorMessage ──────────────────────────────────────────────────── */

function ErrorIcon() {
  return (
    <svg
      className="w-4 h-4 flex-shrink-0"
      aria-hidden="true"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className={errorBase}>
      <ErrorIcon />
      {message}
    </p>
  );
}

/* ── ContactForm ───────────────────────────────────────────────────── */

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { honeypot: '' },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json: { success?: boolean; message?: string; error?: string } =
        await response.json();

      if (response.ok && json.success) {
        setStatus('success');
        // The API acknowledges receipt but does not deliver email.
        setServerMessage(
          json.message ?? 'Your message has been received.'
        );
        reset();
      } else {
        setStatus('error');
        // Surface the server's error message, never a stack trace
        setServerMessage(
          json.error ?? 'Something went wrong. Please try again.'
        );
      }
    } catch {
      // Network failure or non-JSON response
      setStatus('error');
      setServerMessage(
        'Unable to send your message. Please check your connection and try again.'
      );
    }
  };

  /* ── Success state ──── */
  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-[var(--color-brand)]/20 bg-white p-6 shadow-[var(--shadow-card)] tablet:p-8"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-surface)] text-[var(--color-brand)]">
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="m5 12.5 4.5 4.5L19 7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </span>
        <div>
          <p className="mb-1 font-semibold text-[var(--color-brand)]">
            Message received
          </p>
          <p className="mb-0 text-sm leading-relaxed text-[var(--color-text-primary)]">
            {serverMessage}
          </p>
        </div>
      </div>
    );
  }

  /* ── Form ──── */
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact SeedPower Foundation"
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]"
    >
      <div aria-hidden="true" className="h-1 bg-[var(--color-brand)]" />
      <div className="p-5 tablet:p-8 desktop:p-10">
        {status === 'error' && serverMessage && (
          <div
            role="alert"
            className="mb-7 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-error)]/30 bg-[rgba(185,28,28,0.06)] p-4 text-sm text-[var(--color-error)]"
          >
            <ErrorIcon />
            <p className="mb-0">{serverMessage}</p>
          </div>
        )}

        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-5">
          <div>
            <p className="mb-1 font-[var(--font-body)] text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-brand)]">
              Message details
            </p>
            <Heading
              variant="h3"
              className="mb-0 text-[var(--color-text-primary)]"
            >
              Your enquiry
            </Heading>
          </div>
          <p className="mb-0 text-xs text-[var(--color-text-secondary)]">
            <span aria-hidden="true" className="font-bold text-[var(--color-error)]">*</span>
            {' '}Required
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-5 tablet:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelBase}>
              <span>Name</span>
              <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              aria-required="true"
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={errors.name ? 'true' : undefined}
              placeholder="Your name"
              className={cn(inputBase, errors.name && inputError)}
              {...register('name')}
            />
            {errors.name && (
              <FieldError
                id="contact-name-error"
                message={errors.name.message ?? ''}
              />
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className={labelBase}>
              <span>Email</span>
              <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              aria-required="true"
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              aria-invalid={errors.email ? 'true' : undefined}
              placeholder="your@email.com"
              className={cn(inputBase, errors.email && inputError)}
              {...register('email')}
            />
            {errors.email && (
              <FieldError
                id="contact-email-error"
                message={errors.email.message ?? ''}
              />
            )}
          </div>

          <div className="tablet:col-span-2">
            <label htmlFor="contact-subject" className={labelBase}>
              <span>Subject</span>
              <span className="rounded-full bg-[var(--color-bg-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-secondary)]">
                Optional
              </span>
            </label>
            <input
              id="contact-subject"
              type="text"
              autoComplete="off"
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              aria-invalid={errors.subject ? 'true' : undefined}
              placeholder="What is your enquiry about?"
              className={cn(inputBase, errors.subject && inputError)}
              {...register('subject', {
                setValueAs: (value: string) => (value === '' ? undefined : value),
              })}
            />
            {errors.subject && (
              <FieldError
                id="contact-subject-error"
                message={errors.subject.message ?? ''}
              />
            )}
          </div>

          <div className="tablet:col-span-2">
            <label htmlFor="contact-message" className={labelBase}>
              <span>Message</span>
              <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              aria-required="true"
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              aria-invalid={errors.message ? 'true' : undefined}
              placeholder="Your message (at least 10 characters)"
              className={cn(
                inputBase,
                'min-h-[160px] resize-y leading-relaxed',
                errors.message && inputError
              )}
              {...register('message')}
            />
            {errors.message && (
              <FieldError
                id="contact-message-error"
                message={errors.message.message ?? ''}
              />
            )}
          </div>

          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              overflow: 'hidden',
            }}
          >
            <label htmlFor="contact-honeypot" aria-hidden="true">
              Leave this field empty
            </label>
            <input
              id="contact-honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              {...register('honeypot')}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-[var(--color-border)] pt-6 tablet:flex-row tablet:items-center tablet:justify-between">
          <Text variant="body-sm" className="mb-0 text-[var(--color-text-secondary)]">
            Fields marked with <span className="font-bold text-[var(--color-error)]">*</span> are required.
          </Text>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[var(--touch-target-min)] items-center justify-center gap-3 rounded-full bg-[var(--color-brand)] px-7 py-3 text-base font-semibold text-white shadow-[var(--shadow-card)] transition-[background-color,transform,box-shadow] duration-[var(--transition-std)] hover:-translate-y-0.5 hover:bg-[var(--color-brand-hover)] hover:shadow-[0_8px_24px_rgba(45,80,22,0.22)] active:translate-y-0 active:bg-[var(--color-brand-active)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring-color)] disabled:cursor-not-allowed disabled:bg-[var(--color-bg-disabled)] disabled:text-[var(--color-text-disabled)] disabled:shadow-none"
          >
            {isSubmitting ? 'Sending…' : 'Send Message'}
            {!isSubmitting && (
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8h10M8 3l5 5-5 5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
