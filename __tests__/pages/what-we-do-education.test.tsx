import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import EducationPage from '@/app/(content)/what-we-do/education/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/what-we-do/education' }));

describe('EducationPage', () => {
  it('renders without error', () => {
    render(<EducationPage />);
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 "Education"', () => {
    render(<EducationPage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Education');
  });

  it('renders the programme hero with its education photograph', () => {
    render(<EducationPage />);
    expect(screen.queryByText('What We Do', { exact: true })).not.toBeInTheDocument();
    expect(
      screen.getByText(/SeedPower’s Oyugis and Nyakach campuses provide education/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/core mandate/i)).not.toBeInTheDocument();
    const heroImage = screen.getByRole('img', {
      name: 'Pupils and staff gather at a SeedPower education campus.',
    });
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute('loading', 'eager');
    expect(
      within(screen.getByRole('region', { name: 'Education' })).getByRole('link', {
        name: 'Our Campuses',
      })
    ).toHaveAttribute('href', '#campuses-heading');
  });

  it('renders both campus H3 headings', () => {
    render(<EducationPage />);
    expect(screen.getByRole('heading', { level: 3, name: 'Oyugis Campus' })).toBeInTheDocument();
    // Nyakach heading contains "Nyakach Campus" with subtitle
    expect(screen.getByText(/Nyakach Campus/)).toBeInTheDocument();
  });

  it('renders verified Oyugis figures', () => {
    render(<EducationPage />);
    expect(screen.getByText('January 2019')).toBeInTheDocument();
    expect(screen.getByText('225 students')).toBeInTheDocument();
  });

  it('renders verified Nyakach figures', () => {
    render(<EducationPage />);
    expect(screen.getByText('2021')).toBeInTheDocument();
    expect(screen.getByText('185 students')).toBeInTheDocument();
  });

  it('renders the Oyugis and Nyakach totals separately', () => {
    render(<EducationPage />);
    expect(screen.getByText('225', { selector: 'strong' }).closest('p')).toHaveTextContent('225 Oyugis students');
    expect(screen.getByText('185', { selector: 'strong' }).closest('p')).toHaveTextContent('185 Nyakach students');
  });

  it('provides distinct photographs for both campuses', () => {
    render(<EducationPage />);
    const oyugisImage = screen.getByRole('img', {
      name: 'Pupils gather outside SeedPower School at the Oyugis Campus.',
    });
    expect(oyugisImage).toBeInTheDocument();
    expect(oyugisImage).toHaveAttribute('loading', 'eager');
    expect(
      screen.getByRole('img', { name: 'Pupils gather outside the Grinnell Family Campus in Nyakach.' })
    ).toBeInTheDocument();
  });

  it('renders a teacher development photograph', () => {
    render(<EducationPage />);
    expect(
      screen.getByRole('img', {
        name: 'Teachers participate in a teacher development workshop.',
      })
    ).toBeInTheDocument();
  });

  it('includes teacher development within the Education page', () => {
    render(<EducationPage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Teacher Development' })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Little Light House USA/i)).toHaveLength(2);
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'P' &&
          element.textContent?.includes(
            'trained and empowered 3,238 education and community stakeholders'
          ) === true
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/The training brings together key stakeholders across the inclusive education ecosystem/i)).toBeInTheDocument();
    expect(screen.queryByText('Kisumu, Kenya')).not.toBeInTheDocument();
  });

  it('renders donate CTA linking to /give/donate', () => {
    render(<EducationPage />);
    expect(screen.getByRole('link', { name: /donate now/i })).toHaveAttribute('href', '/give/donate');
  });

  it('does not display Turkana figures', () => {
    render(<EducationPage />);
    expect(screen.queryByText(/2,460|1,260|680/)).not.toBeInTheDocument();
  });

  it('announces the Nyakach heading as "Nyakach Campus" with the subtitle separate', () => {
    render(<EducationPage />);
    // a11y-content F-4: subtitle moved outside the <h3> so the heading's
    // accessible name is the campus name only.
    expect(
      screen.getByRole('heading', { level: 3, name: 'Nyakach Campus' })
    ).toBeInTheDocument();
    expect(screen.getByText('Grinnell Family Campus')).toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<EducationPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
