import { Abril_Fatface, Open_Sans } from 'next/font/google';

/**
 * Abril Fatface — selected editorial display typeface.
 * Used for large H1 and H2 headings to provide a confident NGO editorial voice.
 */
export const abrilFatface = Abril_Fatface({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-abril',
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
