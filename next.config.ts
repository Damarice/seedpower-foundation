import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 85, 90],
  },

  /**
   * Security headers — applied to every route.
   * Architecture v1.2 — Section 8.6.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  /**
   * 301 redirects from old WordPress URLs.
   * Architecture v1.2 — Section 5.2.
   * Only confirmed redirects from the verified route map are included.
   */
  async redirects() {
    return [
      {
        source: '/about-us',
        destination: '/who-we-are',
        permanent: true,
      },
      {
        source: '/about-us/:path*',
        destination: '/who-we-are',
        permanent: true,
      },
      {
        source: '/elementor-2202',
        destination: '/what-we-do/other-programs',
        permanent: true,
      },
      {
        source: '/ways-to-donate',
        destination: '/give',
        permanent: true,
      },
      {
        source: '/ways-to-donate/donate',
        destination: '/give/donate',
        permanent: true,
      },
      {
        source: '/ways-to-donate/online-fundraising',
        destination: '/give',
        permanent: true,
      },
      {
        source: '/fundraise',
        destination: '/give',
        permanent: true,
      },
      {
        source: '/what-we-do/teacher-outreach-training',
        destination: '/what-we-do/education#teacher-development',
        permanent: true,
      },
      {
        source: '/what-we-do/teacher-training',
        destination: '/what-we-do/education#teacher-development',
        permanent: true,
      },
      {
        source: '/what-we-do/wash',
        destination: '/what-we-do/other-programs#wash',
        permanent: true,
      },
      {
        source: '/what-we-do/food-project',
        destination: '/what-we-do/other-programs#food-project',
        permanent: true,
      },
      {
        source: '/what-we-do/community-outreach',
        destination: '/what-we-do/other-programs#community-outreach',
        permanent: true,
      },
      {
        source: '/volunteer',
        destination: '/get-involved/volunteer',
        permanent: true,
      },
      {
        source: '/get-involved',
        destination: '/get-involved/volunteer',
        permanent: true,
      },
      {
        source: '/sponsor-a-child',
        destination: '/get-involved/sponsor-a-child',
        permanent: true,
      },
      {
        source: '/visit-your-child',
        destination: '/get-involved/sponsor-a-child',
        permanent: true,
      },
      {
        source: '/contact/news',
        destination: '/impact',
        permanent: true,
      },
      {
        source: '/contact/news/success-stories',
        destination: '/impact/success-stories',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
