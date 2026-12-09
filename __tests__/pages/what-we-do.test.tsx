import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import WhatWeDoPage from '@/app/(content)/what-we-do/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/what-we-do' }));

describe('WhatWeDoPage', () => {
  it('renders without error', () => {
    render(<WhatWeDoPage />);
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 "What We Do"', () => {
    render(<WhatWeDoPage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('What We Do');
  });

  it('renders the verified overview statement', () => {
    render(<WhatWeDoPage />);
    expect(
      screen.getByText(/strengthen access to inclusive learning, particularly for children with special needs/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/improve livelihoods for children, caregivers and vulnerable communities/i)
    ).toBeInTheDocument();
  });

  it('renders a photo-led hero with a link to Education', () => {
    render(<WhatWeDoPage />);
    expect(
      within(screen.getByRole('region', { name: 'What We Do' })).queryByText(
        'Our Programmes',
        { exact: true }
      )
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'SeedPower students and community members gather at a school campus.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Explore Education' })
    ).toHaveAttribute('href', '/what-we-do/education');
  });

  it('renders Education and Complementary Programmes as the two programme pages', () => {
    render(<WhatWeDoPage />);
    expect(screen.getByRole('heading', { level: 3, name: 'Education' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Complementary Programmes' })).toBeInTheDocument();
    expect(
      screen.getByText(/Beyond education, SeedPower strengthens the well-being of learners and their communities through Water, Sanitation and Hygiene \(WASH\) initiatives/i)
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: 'Teacher Training' })).not.toBeInTheDocument();
  });

  it('uses images for the Education and Complementary Programmes cards', () => {
    render(<WhatWeDoPage />);
    const educationImage = screen.getByRole('img', {
      name: 'Two pupils read together in a classroom.',
    });
    expect(educationImage).toBeInTheDocument();
    expect(educationImage).toHaveAttribute('loading', 'eager');
    expect(screen.getByRole('img', { name: 'Pupils collect water at a school water point.' })).toBeInTheDocument();
  });

  it('programme cards link to the two consolidated routes', () => {
    render(<WhatWeDoPage />);
    const routes = [
      [/learn more about education/i, '/what-we-do/education'],
      [/learn more about complementary programmes/i, '/what-we-do/other-programs'],
    ] as const;
    for (const [name, href] of routes) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    }
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<WhatWeDoPage />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('describes Education directly without a mandate label', () => {
    render(<WhatWeDoPage />);
    expect(screen.getByText(/inclusive learning, particularly for children with special needs/i)).toBeInTheDocument();
    expect(screen.queryByText(/core mandate/i)).not.toBeInTheDocument();
  });
});
