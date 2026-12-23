'use client';

/**
 * Header — sticky site navigation.
 *
 * Heights: 80px mobile (h-[var(--nav-height-mobile)]),
 *          88px desktop (desktop:h-[var(--nav-height-desktop)]).
 * Background: var(--color-bg-page) (#ffffff).
 * Bottom border: 1px solid var(--color-border).
 * The header stays visible while scrolling with a subtle translucent surface.
 *
 * Logo: selected official SeedPower mark in its full-colour variant.
 * Donate button: ButtonLink variant primary → /give/donate.
 * Hamburger: visible below desktop (< 1024px); toggles MobileNav drawer.
 *
 * Architecture v1.2 — Section 4.2 (Header.tsx).
 * Visual Design Direction v2.0 — Section 2.1.
 */
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Navigation } from '@/components/layout/Navigation';
import { MobileNav } from '@/components/layout/MobileNav';

const focusRing = [
  'focus-visible:outline',
  'focus-visible:outline-[length:var(--focus-ring-width)]',
  'focus-visible:outline-[color:var(--focus-ring-color)]',
  'focus-visible:[outline-style:var(--focus-ring-style)]',
  'focus-visible:outline-offset-[var(--focus-ring-offset)]',
].join(' ');

export function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileNavClosing, setMobileNavClosing] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close drawer when resized to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileNavOpen(false);
        setMobileNavClosing(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openMobileNav = () => {
    setMobileNavClosing(false);
    setMobileNavOpen(true);
  };

  const closeMobileNav = () => {
    if (mobileNavClosing) return;
    setMobileNavClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setMobileNavOpen(false);
      setMobileNavClosing(false);
      hamburgerRef.current?.focus();
    }, 300);
  };

  return (
    <>
      <header
        className={[
          'sticky top-0 z-30 border-b border-[var(--color-border)]',
          'bg-white/90 backdrop-blur-md',
          'shadow-[0_1px_8px_rgba(26,26,26,0.04)]',
          'h-[var(--nav-height-mobile)] desktop:h-[var(--nav-height-desktop)]',
          'flex items-center',
        ].join(' ')}
      >
        <div
          className={[
            'w-full',
            'px-[var(--container-padding-mobile)] tablet:px-[var(--container-padding-tablet)]',
            'max-w-[var(--container-max)] mx-auto',
            'flex items-center justify-between',
          ].join(' ')}
        >
          <Link
            href="/"
            aria-label="SeedPower Foundation — home"
            className="flex h-full w-18 shrink-0 items-center no-underline desktop:w-20"
          >
            <Image
              src="/images/branding/seedpower-foundation-logo.svg"
              alt="SeedPower Foundation"
              width={540}
              height={575}
              className="h-18 w-18 object-contain desktop:h-20 desktop:w-20"
            />
          </Link>

          {/* Desktop navigation — hidden below 1024px */}
          <div className="hidden desktop:flex items-center flex-1 justify-center">
            <Navigation />
          </div>

          {/* Right side: Donate button + hamburger */}
          <div className="flex items-center gap-4">
            {/* Donate button — hidden on mobile, visible at tablet and above */}
            <div className="hidden tablet:block">
              <ButtonLink
                href="/give/donate"
                variant="primary"
                size="sm"
                className="!rounded-full !border-[var(--color-brand)] !bg-[var(--color-brand)] !px-5 !py-2.5 !font-semibold !text-white shadow-sm hover:!border-[var(--color-brand-hover)] hover:!bg-[var(--color-brand-hover)]"
              >
                Donate
              </ButtonLink>
            </div>

            {/* Hamburger — visible below desktop */}
            <button
              ref={hamburgerRef}
              type="button"
              onClick={openMobileNav}
              aria-label="Open navigation menu"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-drawer"
              className={[
                'desktop:hidden',
                'w-11 h-11 flex items-center justify-center',
                'rounded-[var(--radius-sm)]',
                focusRing,
              ].join(' ')}
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer rendered outside header so it covers the full viewport */}
      {mobileNavOpen && (
        <MobileNav
          id="mobile-nav-drawer"
          onClose={closeMobileNav}
          closing={mobileNavClosing}
        />
      )}
    </>
  );
}
