import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import EducationPage from '@/app/(content)/what-we-do/education/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/what-we-do/education' }));

describe('Education teacher development section', () => {
  it('includes the Little Light House USA partnership and all participant groups', () => {
    render(<EducationPage />);
    expect(screen.getByText(/Little Light House USA/i)).toBeInTheDocument();
    expect(screen.getByText('Special Needs and ECDE teachers')).toBeInTheDocument();
    expect(screen.getByText('Social workers')).toBeInTheDocument();
    expect(screen.getByText('Parents of children with special needs')).toBeInTheDocument();
    expect(screen.getByText('Community leaders')).toBeInTheDocument();
    expect(screen.getByText('Community-based organisations (CBOs)')).toBeInTheDocument();
  });

  it('preserves participant reach and the confirmed conference details', () => {
    render(<EducationPage />);
    expect(
      screen.getByText('1,738 individuals reached across all 47 counties in Kenya.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /International Conference — January 2022/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/305 special needs and ECDE teachers/i)).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Participants work through an activity at a teacher-development conference.',
      })
    ).toBeInTheDocument();
  });

  it('does not invent a date range for the cumulative 1,738 figure', () => {
    render(<EducationPage />);
    expect(screen.queryByText(/since \d{4}.*1,738|1,738.*since \d{4}/i)).not.toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<EducationPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
