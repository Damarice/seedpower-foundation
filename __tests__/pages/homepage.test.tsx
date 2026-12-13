/**
 * Tests for app/page.tsx — the homepage.
 *
 * Covers:
 *   - Renders without error.
 *   - Single H1 (the active hero carousel slide).
 *   - The standalone mission strip is omitted from the homepage.
 *   - Impact statistics section with the confirmed figures.
 *   - Programme grid section heading and two consolidated programme titles.
 *   - Stories of Change heading and two story features.
 *   - Get Involved CTA section heading and three column links.
 *   - Sections have accessible labels.
 *   - axe accessibility check.
 */
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import HomePage from '@/app/page';

expect.extend(toHaveNoViolations);

jest.mock('next/navigation', () => ({ usePathname: () => '/' }));

describe('HomePage', () => {
  it('renders without error', () => {
    render(<HomePage />);
    expect(document.body).toBeTruthy();
  });

  it('has exactly one H1', () => {
    render(<HomePage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
  });

  it('does not render the standalone mission statement on the homepage', () => {
    render(<HomePage />);
    expect(
      screen.queryByText(/enable, equip and empower students with special needs/i)
    ).not.toBeInTheDocument();
  });

  it('renders the confirmed impact statistics without women’s ministry content', () => {
    render(<HomePage />);
    const impact = screen.getByRole('region', { name: /our impact/i });
    // F3 fix: each stat's figure and label render as separate visible texts
    // (the combined aria-label was removed).
    expect(within(impact).getByText('225', { selector: '.sr-only' })).toBeInTheDocument();
    expect(within(impact).getByText('Oyugis Campus Students')).toBeInTheDocument();
    expect(within(impact).getByText('185', { selector: '.sr-only' })).toBeInTheDocument();
    expect(within(impact).getByText('GF Campus, Nyakach Students')).toBeInTheDocument();
    expect(within(impact).getByText('679', { selector: '.sr-only' })).toBeInTheDocument();
    expect(within(impact).getByText('Drumright Medical Team in Partnership with Kisumu County and Homabay County')).toBeInTheDocument();
    expect(within(impact).queryByText('Educators Trained')).not.toBeInTheDocument();
    expect(within(impact).getByText('2018', { selector: '.sr-only' })).toBeInTheDocument();
    expect(within(impact).queryByText(/women/i)).not.toBeInTheDocument();
    expect(within(impact).getByText('Year Founded')).toBeInTheDocument();
  });

  it('renders the What We Do section heading as an H2', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'What We Do' })
    ).toBeInTheDocument();
  });

  it('renders Education first and avoids a mandate label', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 3, name: 'Education' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Complementary Programmes' })).toBeInTheDocument();
    expect(
      screen.getByText(/Beyond education, SeedPower strengthens the well-being of learners and their communities through Water, Sanitation and Hygiene \(WASH\) initiatives/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/core mandate/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/school-based support .* teacher development/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/children’s learning and teacher development/i)
    ).toBeInTheDocument();
  });

  it('describes Education as the main work and supporting programmes as complementary', () => {
    render(<HomePage />);
    expect(
      screen.getByText(/Guided by the love of Christ and grounded in our belief that every child is created in the image of God/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/women/i)).not.toBeInTheDocument();
  });

  it('links to the two consolidated programme pages and the programmes index', () => {
    render(<HomePage />);
    const routes = [
      ['/what-we-do/education', /learn more about education/i],
      ['/what-we-do/other-programs', /learn more about complementary programmes/i],
    ] as const;
    for (const [href, accessibleName] of routes) {
      expect(screen.getByRole('link', { name: accessibleName })).toHaveAttribute('href', href);
    }
    expect(screen.getByRole('link', { name: 'View All Programmes' })).toHaveAttribute(
      'href',
      '/what-we-do'
    );
  });

  it('renders the Stories of Change heading', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Stories of Change' })
    ).toBeInTheDocument();
  });

  it('renders both verified story headlines', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 3, name: 'Growing Across Two Campuses' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Bringing Clean Water Closer' })).toBeInTheDocument();
  });

  it('does not render women’s ministry information or links', () => {
    render(<HomePage />);
    expect(screen.queryByText(/women/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /women/i })).not.toBeInTheDocument();
  });

  it('uses the existing programme and success stories routes', () => {
    render(<HomePage />);
    expect(screen.getAllByRole('link', { name: 'Explore Story' })).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: 'Explore Story' }).map((link) => link.getAttribute('href'))).toEqual([
      '/what-we-do/education',
      '/what-we-do/other-programs#wash',
    ]);
    expect(screen.getByRole('link', { name: 'View All Stories' })).toHaveAttribute('href', '/impact/success-stories');
  });

  it('renders the Get Involved section with accessible label', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('region', { name: /get involved/i })
    ).toBeInTheDocument();
  });

  it('renders all three Get Involved CTA links', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('link', { name: /give now/i })
    ).toHaveAttribute('href', '/give/donate');
    expect(
      screen.getByRole('link', { name: /get involved/i })
    ).toHaveAttribute('href', '/get-involved/volunteer');
    expect(
      screen.getByRole('link', { name: /sponsor/i })
    ).toHaveAttribute('href', '/get-involved/sponsor-a-child');
  });

  it('renders the impact statistics section with accessible label', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('region', { name: /our impact/i })
    ).toBeInTheDocument();
  });

  it('does not render its own main landmark (the root layout provides <main>)', () => {
    // F1 fix: page.tsx uses a Fragment, not a nested <main> inside the layout's <main>.
    render(<HomePage />);
    expect(screen.queryByRole('main')).not.toBeInTheDocument();
  });

  it('keeps the Get Involved section on the accessible light surface', () => {
    render(<HomePage />);
    const region = screen.getByRole('region', { name: /get involved/i });
    expect(region.className).toContain('bg-[var(--color-bg-soft)]');
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<HomePage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
