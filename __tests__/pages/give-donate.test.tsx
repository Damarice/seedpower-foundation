import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DonatePage from '@/app/(content)/give/donate/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/give/donate' }));

describe('DonatePage', () => {
  it('renders without error', () => {
    render(<DonatePage />);
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 "Donate"', () => {
    render(<DonatePage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Donate');
  });

  it('renders the verified source tagline', () => {
    render(<DonatePage />);
    expect(
      screen.getByText(/a cheerful giver will change the world/i)
    ).toBeInTheDocument();
  });

  it('uses the verified outreach image in a hero without a call to action', () => {
    render(<DonatePage />);
    const hero = screen.getByRole('region', { name: 'Donate' });
    expect(
      within(hero).getByRole('img', {
        name: 'Community members receive relief food during an outreach.',
      })
    ).toBeInTheDocument();
    expect(within(hero).queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders the verified donation impact messaging', () => {
    render(<DonatePage />);
    expect(
      screen.getByText(/your generous gift will bring joy and purpose/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/every amount counts/i)).toBeInTheDocument();
  });

  it('renders all three verified donation impact tiers', () => {
    render(<DonatePage />);
    expect(screen.getByText('$20')).toBeInTheDocument();
    expect(screen.getByText('$40')).toBeInTheDocument();
    expect(screen.getByText('$480')).toBeInTheDocument();
    // Descriptions verbatim from source
    expect(screen.getByText(/feed a child for a month/i)).toBeInTheDocument();
    expect(screen.getByText(/send a child to school for a month/i)).toBeInTheDocument();
    expect(screen.getByText(/send a child to school for a year/i)).toBeInTheDocument();
  });

  it('renders fundraising projects without the Turkana project', () => {
    render(<DonatePage />);
    expect(screen.getByRole('heading', { level: 2, name: 'Projects to Fund' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Text Book Drive' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Teacher Health Cover' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Staff Salaries' })).toBeInTheDocument();
    expect(screen.getByText(/19 teachers at \$400 per month and 6 teacher assistants at \$200 per month/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'SeedPower School - Grinnell Family Campus, Nyakach',
      })
    ).toBeInTheDocument();
    expect(screen.queryByText('Support Turkana')).not.toBeInTheDocument();
  });

  it('mentions monthly giving option', () => {
    render(<DonatePage />);
    const monthlyEls = screen.getAllByText(/monthly/i);
    expect(monthlyEls.length).toBeGreaterThanOrEqual(1);
  });

  it('renders the primary NeonCRM donation link with the exact confirmed URL', () => {
    render(<DonatePage />);
    const neonLink = screen.getByRole('link', {
      name: /donate to seedpower foundation via our secure giving platform/i,
    });
    expect(neonLink).toHaveAttribute(
      'href',
      'https://btgii.app.neoncrm.com/forms/seedpower'
    );
  });

  it('NeonCRM link opens in a new tab with noopener noreferrer', () => {
    render(<DonatePage />);
    const neonLink = screen
      .getAllByRole('link')
      .find(
        (el) =>
          el.getAttribute('href') ===
          'https://btgii.app.neoncrm.com/forms/seedpower'
      );
    expect(neonLink).toBeDefined();
    expect(neonLink!.getAttribute('target')).toBe('_blank');
    expect(neonLink!.getAttribute('rel')).toContain('noopener');
    expect(neonLink!.getAttribute('rel')).toContain('noreferrer');
  });

  it('does not render an embedded payment form', () => {
    render(<DonatePage />);
    // No <form> element should be present (Phase 7 boundary)
    expect(document.querySelector('form')).toBeNull();
  });

  it('does not invent donation amounts beyond the three verified tiers', () => {
    render(<DonatePage />);
    // No invented amounts like $10, $50, $100 etc.
    expect(screen.queryByText(/^\$10$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/^\$50$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/^\$100$/)).not.toBeInTheDocument();
  });

  it('renders the three Get Involved choices', () => {
    render(<DonatePage />);
    expect(
      screen.getByRole('region', { name: /get involved/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /^pray$/i })
    ).toHaveAttribute('href', '/get-involved/pray');
    expect(
      screen.getAllByRole('link', { name: /^volunteer$/i })[0]
    ).toHaveAttribute('href', '/get-involved/volunteer');
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<DonatePage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
