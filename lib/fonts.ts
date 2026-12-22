import { Bricolage_Grotesque, Open_Sans, Source_Sans_3 } from 'next/font/google';

/**
 * Bricolage Grotesque — heading typeface
 * Used for H1–H4 across all pages.
 */
export const bricolageGrotesque = Bricolage_Grotesque({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
});

/**
 * Source Sans 3 — body and UI typeface
 * Used for body text, navigation, buttons, labels, and captions.
 */
export const sourceSans = Source_Sans_3({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-source-sans',
});

/**
 * Open Sans — navigation and header/UI typeface
 * Matches the reference site's header and navigation typography.
 */
export const openSans = Open_Sans({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});
