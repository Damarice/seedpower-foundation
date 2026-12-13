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

  it('has a single H1 "Fundraise on Special Projects"', () => {
    render(<DonatePage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Fundraise on Special Projects');
  });

  it('shows the original Fundraise image below the Fundraise for SeedPower heading', () => {
    render(<DonatePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Fundraise for SeedPower' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'SeedPower Foundation fundraising campaign photograph.',
      })
    ).toBeInTheDocument();
  });

  it('uses the verified outreach image in a hero without a call to action', () => {
    render(<DonatePage />);
    const hero = screen.getByRole('region', { name: 'Fundraise on Special Projects' });
    expect(
      within(hero).getByRole('img', {
        name: 'Community members receive relief food during an outreach.',
      })
    ).toBeInTheDocument();
    expect(within(hero).queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders fundraising projects without the Turkana project', () => {
    render(<DonatePage />);
    expect(screen.getByText(/Every single penny you raise for SeedPower counts/i)).toBeInTheDocument();
    expect(screen.getByText(/Find out more about SeedPower/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Projects to Fund' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Text Book Drive' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Teacher health cover' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Staff Salaries' })).toBeInTheDocument();
    expect(screen.getByText(/19 Teachers salary @ \$400 per month/i)).toBeInTheDocument();
    expect(screen.getByText(/6 Teacher assistants @ \$200 per month/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'SeedPower School – Grinnell Family Campus, Nyakach',
      })
    ).toBeInTheDocument();
    expect(screen.queryByText('Support Turkana')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Together we can change the world' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Join Today' })).toHaveAttribute('href', '/contact');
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

  it('passes axe accessibility check', async () => {
    const { container } = render(<DonatePage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
