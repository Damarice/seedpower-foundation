import { Bricolage_Grotesque, Open_Sans } from 'next/font/google';

/**
 * Bricolage Grotesque — expressive heading typeface.
 */
export const bricolageGrotesque = Bricolage_Grotesque({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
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
