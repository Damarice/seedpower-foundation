/**
 * Shared navigation item data.
 * Routes are drawn exclusively from the verified route map in
 * Technical Implementation Architecture v1.2 — Section 5.1.
 *
 * /give/campaigns and /give/events are deferred until content is confirmed.
 * /impact/gallery is explicitly deferred (not in verified route map).
 */
import { COMPLEMENTARY_PROGRAMMES_TITLE } from '@/lib/programmeContent';

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Who We Are',
    href: '/who-we-are',
  },
  {
    label: 'What We Do',
    href: '/what-we-do',
    children: [
      { label: 'Education', href: '/what-we-do/education' },
      { label: COMPLEMENTARY_PROGRAMMES_TITLE, href: '/what-we-do/other-programs' },
    ],
  },
  {
    label: 'Our Impact',
    href: '/impact',
    children: [
      { label: 'Impact Overview', href: '/impact' },
      { label: 'Success Stories', href: '/impact/success-stories' },
    ],
  },
  {
    label: 'Get Involved',
    href: '/get-involved/volunteer',
    children: [
      { label: 'Volunteer', href: '/get-involved/volunteer' },
      { label: 'Sponsor a Child', href: '/get-involved/sponsor-a-child' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];
