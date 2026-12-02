'use client';

import { useEffect, useState } from 'react';

export interface SectionJumpNavItem {
  id: string;
  label: string;
}

interface SectionJumpNavProps {
  items: readonly SectionJumpNavItem[];
  label?: string;
}

export function SectionJumpNav({
  items,
  label = 'On this page',
}: SectionJumpNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((target): target is HTMLElement => target instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleTarget = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (visibleTarget) setActiveId(visibleTarget.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label={label} className="mb-8">
      <ul className="m-0 flex list-none gap-2 overflow-x-auto p-0 pb-2">
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(item.id)}
                className={[
                  'inline-flex min-h-11 items-center rounded-full border px-4',
                  'font-[var(--font-body)] text-sm font-semibold no-underline',
                  'transition-colors duration-[var(--transition-std)]',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                  'focus-visible:outline-[var(--color-brand)]',
                  isActive
                    ? 'border-[var(--color-brand)] bg-[var(--color-brand)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-bg-page)] text-[var(--color-brand)] hover:bg-[var(--color-brand-surface)]',
                ].join(' ')}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
