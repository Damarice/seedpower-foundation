'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { Heading, Text } from '@/components/ui/Typography';

export interface CampusSwitcherItem {
  id: string;
  name: string;
  subtitle?: string;
  established: string;
  pupils: string;
  location: string;
  imageLoading: 'eager' | 'lazy';
  imageSrc: string;
  imageAlt: string;
  description: string;
}

interface CampusSwitcherProps {
  campuses: readonly CampusSwitcherItem[];
}

export function CampusSwitcher({ campuses }: CampusSwitcherProps) {
  const [activeCampusId, setActiveCampusId] = useState(campuses[0]?.id ?? '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (campuses.length === 0) {
    throw new Error('CampusSwitcher requires at least one campus.');
  }

  const activeCampusIndex = campuses.findIndex(
    (campus) => campus.id === activeCampusId
  );
  if (activeCampusIndex === -1) {
    throw new Error(`Unknown active campus: "${activeCampusId}".`);
  }

  const focusTab = (index: number) => {
    const campus = campuses[index];
    if (!campus) return;
    setActiveCampusId(campus.id);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((index + 1) % campuses.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((index - 1 + campuses.length) % campuses.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(campuses.length - 1);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a campus"
        className="mb-6 flex flex-wrap gap-2"
      >
        {campuses.map((campus, index) => {
          const isActive = index === activeCampusIndex;

          return (
            <button
              key={campus.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`campus-tab-${campus.id}`}
              aria-selected={isActive}
              aria-controls={`campus-panel-${campus.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveCampusId(campus.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={[
                'inline-flex min-h-11 items-center rounded-full border px-5',
                'font-[var(--font-body)] text-sm font-semibold transition-colors',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] motion-reduce:transition-none',
                isActive
                  ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-page)] text-[var(--color-brand)] hover:bg-[var(--color-brand-surface)]',
              ].join(' ')}
            >
              {campus.name}
            </button>
          );
        })}
      </div>

      {campuses.map((campus, index) => {
        const isActive = index === activeCampusIndex;
        const imageOnRight = campus.id === 'nyakach';

        return (
          <div
            key={campus.id}
            role="tabpanel"
            id={`campus-panel-${campus.id}`}
            aria-labelledby={`campus-tab-${campus.id}`}
            tabIndex={0}
            hidden={!isActive}
          >
            <article className="grid items-center gap-6 border-t border-[var(--color-border)] pt-8 desktop:grid-cols-2 desktop:gap-14">
              <div
                className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] ${imageOnRight ? 'desktop:order-2' : ''}`}
              >
                <Image
                  src={campus.imageSrc}
                  alt={campus.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  quality={85}
                  loading={campus.imageLoading}
                  className="object-cover object-center transition-transform duration-[var(--transition-slow)] [@media(hover:hover)]:group-hover:scale-[1.035] motion-reduce:transition-none"
                />
              </div>
              <div className={imageOnRight ? 'desktop:order-1' : ''}>
                <Heading
                  variant="h3"
                  className="mb-1 text-[var(--color-brand)]"
                >
                  {campus.name}
                </Heading>
                {campus.subtitle && (
                  <p className="mb-3 font-[var(--font-body)] text-sm text-[var(--color-text-secondary)]">
                    {campus.subtitle}
                  </p>
                )}
                <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[var(--color-border)] py-4 tablet:grid-cols-3">
                  <div>
                    <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                      Established
                    </dt>
                    <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                      {campus.established}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                      Pupils
                    </dt>
                    <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                      {campus.pupils}
                    </dd>
                  </div>
                  <div className="col-span-2 tablet:col-span-1">
                    <dt className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                      Location
                    </dt>
                    <dd className="font-[var(--font-body)] text-sm text-[var(--color-text-primary)]">
                      {campus.location}
                    </dd>
                  </div>
                </dl>
                <Text
                  variant="body"
                  className="text-[var(--color-text-secondary)]"
                >
                  {campus.description}
                </Text>
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
