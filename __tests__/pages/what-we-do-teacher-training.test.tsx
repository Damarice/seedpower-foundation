import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import EducationPage from '@/app/(content)/what-we-do/education/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/what-we-do/education' }));

describe('Education teacher development section', () => {
  it('includes the Little Light House USA partnership and the stakeholder statement', () => {
    render(<EducationPage />);
    expect(screen.getAllByText(/Little Light House USA/i)).toHaveLength(2);
    expect(
      screen.getByText(/The training brings together key stakeholders across the inclusive education ecosystem/i)
    ).toBeInTheDocument();
  });

  it('preserves training impact and omits the removed conference feature', () => {
    render(<EducationPage />);
    expect(
      screen.getByText(/trained and empowered 3,238 education and community stakeholders across all 47 counties in Kenya/i)
    ).toBeInTheDocument();
    expect(screen.queryByText('Kisumu, Kenya')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('img', {
        name: 'Participants work through an activity at a teacher-development conference.',
      })
    ).not.toBeInTheDocument();
  });

  it('does not invent a date range for the cumulative 3,238 figure', () => {
    render(<EducationPage />);
    expect(screen.queryByText(/since \d{4}.*3,238|3,238.*since \d{4}/i)).not.toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<EducationPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
