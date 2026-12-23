import { DM_Serif_Display, Open_Sans } from 'next/font/google';

/**
 * DM Serif Display — restrained editorial display typeface.
 * Used for large H1 and H2 headings to provide a confident NGO voice
 * without the heavier, poster-like character of Abril Fatface.
 */
export const dmSerifDisplay = DM_Serif_Display({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-serif',
});

/**
 * Open Sans — navigation and header/UI typeface
 * Used for body, navigation, buttons, labels, and captions.
 */
export const openSans = Open_Sans({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});
