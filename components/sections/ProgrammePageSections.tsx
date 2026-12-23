import Image from 'next/image';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Heading, Text } from '@/components/ui/Typography';
import { cn } from '@/lib/cn';

interface ProgrammeImagePlaceholderProps {
  label: string;
  imageSrc?: string;
  imageAlt?: string;
  imageSizes?: string;
  imageLoading?: 'eager' | 'lazy';
  imageClassName?: string;
  className?: string;
  placement?: 'center' | 'bottom-right';
}

export function ProgrammeImagePlaceholder({
  label,
  imageSrc,
  imageAlt,
  imageSizes = '100vw',
  imageLoading = 'lazy',
  imageClassName,
  className,
  placement = 'center',
}: ProgrammeImagePlaceholderProps) {
  return (
    <div
      {...(!imageSrc ? { role: 'img', 'aria-label': label } : {})}
      className={cn(
        'group',
        'flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_72%_24%,rgba(255,255,255,0.78),transparent_38%),linear-gradient(145deg,var(--color-bg-warm),var(--color-bg-soft))]',
        className
      )}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt ?? label}
          fill
          sizes={imageSizes}
          quality={85}
          loading={imageLoading}
          className={cn(
            'object-cover object-center',
            'transition-transform duration-[var(--transition-slow)]',
            '[@media(hover:hover)]:group-hover:scale-[1.035]',
            'group-focus-within:scale-[1.035]',
            'motion-reduce:transition-none',
            imageClassName
          )}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'flex flex-col items-center gap-3 px-5 text-center text-[var(--color-text-secondary)]',
            placement === 'bottom-right' && 'absolute bottom-5 right-5 scale-90'
          )}
        >
          <svg
            className="h-10 w-10 text-[var(--color-brand)]/70"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="12" cy="12" r="3" />
            <path d="M7 5l1-2h8l1 2" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-[0.12em]">
            Photography placeholder
          </span>
        </span>
      )}
    </div>
  );
}

interface ProgrammePageHeroProps {
  headingId: string;
  title: string;
  description: string | readonly string[];
  imageLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  imageSizes?: string;
  imageLoading?: 'eager' | 'lazy';
  imageClassName?: string;
}

export function ProgrammePageHero({
  headingId,
  title,
  description,
  imageLabel,
  imageSrc,
  imageAlt,
  imageSizes = '100vw',
  imageLoading = 'eager',
  imageClassName,
}: ProgrammePageHeroProps) {
  return (
    <Section
      background="brand"
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[360px] items-center overflow-hidden py-12 tablet:min-h-[420px] tablet:py-16 desktop:min-h-[460px] desktop:py-20"
    >
      <ProgrammeImagePlaceholder
        label={imageLabel}
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        imageSizes={imageSizes}
        imageLoading={imageLoading}
        imageClassName={imageClassName}
        placement="bottom-right"
        className="absolute inset-0 z-0 rounded-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#211f20]/58 via-[#211f20]/38 via-65% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(33,31,32,0.18),transparent_58%)]"
      />
      <Container>
        <div className="relative z-20 max-w-[680px]">
          <Heading
            variant="hero"
            id={headingId}
            className="mb-4 text-white"
          >
            {title}
          </Heading>
          {typeof description === 'string' ? (
            <Text
              variant="body-lg"
              className="max-w-[620px] text-white/90"
            >
              {description}
            </Text>
          ) : (
            <div className="max-w-[620px] space-y-3">
              {description.map((paragraph) => (
                <Text
                  key={paragraph}
                  variant="body-lg"
                  className="text-white/90"
                >
                  {paragraph}
                </Text>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}

interface ProgrammePageCtaProps {
  headingId: string;
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function ProgrammePageCta({
  headingId,
  heading,
  description,
  buttonLabel,
  buttonHref,
}: ProgrammePageCtaProps) {
  return (
    <Section
      background="brand"
      aria-labelledby={headingId}
      className="py-12 tablet:py-14 desktop:py-16"
    >
      <Container>
        <div className="flex flex-col items-start gap-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-10">
          <div className="max-w-[680px]">
            <Heading
              variant="h2"
              id={headingId}
              className="mb-3 text-white"
            >
              {heading}
            </Heading>
            <Text variant="body-lg" className="text-white/90">
              {description}
            </Text>
          </div>
          <ButtonLink
            href={buttonHref}
            variant="ghost"
            size="default"
            className="shrink-0 border-white text-white hover:bg-white/10 hover:text-white"
          >
            {buttonLabel}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
