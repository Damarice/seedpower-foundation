/**
 * Tests for the Success Stories page — /impact/success-stories
 */
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SuccessStoriesPage from '@/app/(content)/impact/success-stories/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/impact/success-stories' }));

describe('SuccessStoriesPage', () => {
  it('renders without error', () => {
    render(<SuccessStoriesPage />);
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 "Success Stories"', () => {
    render(<SuccessStoriesPage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Success Stories');
  });

  it('renders the programme hero with a classroom photograph', () => {
    render(<SuccessStoriesPage />);
    expect(
      screen.getByRole('img', {
        name: 'Pupils take part in a classroom activity at a SeedPower education centre.',
      })
    ).toBeInTheDocument();
  });

  it('renders the verified first-month education milestone', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(
      screen.getByText(/students enrolled in the first month/i)
    ).toHaveTextContent(/January 2019/i);
  });

  it('omits the conflicting aggregate student total from the source', () => {
    render(<SuccessStoriesPage />);
    expect(screen.queryByText(/\b(?:350|375)\b/)).not.toBeInTheDocument();
  });

  it('renders water reach for each campus without combining different units', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByText('225 students')).toBeInTheDocument();
    expect(screen.getByText('360 families')).toBeInTheDocument();
    expect(screen.getByText('185 students')).toBeInTheDocument();
    expect(screen.getByText('315 families')).toBeInTheDocument();
  });

  it('renders documented programme outcomes without unverified timeframes', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByText('679')).toBeInTheDocument();
    expect(screen.getByText(/offered free dental check-ups to 360 SeedPower students and community members/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Drumright Medical Team' })).toBeInTheDocument();
    expect(screen.getByText('3,238')).toBeInTheDocument();
    expect(
      screen.getByText(/Through its partnership with Little Light House USA, SeedPower has trained and empowered 3,238 education and community stakeholders across all 47 counties in Kenya and beyond into East Africa/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/These initiatives strengthen inclusive education practices, build professional capacity and foster supportive learning environments where every child can thrive/i)
    ).toBeInTheDocument();
    expect(screen.queryByText('1,738')).not.toBeInTheDocument();
    expect(screen.queryByText('500+')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Inclusive Education Training in Rwanda' })
    ).not.toBeInTheDocument();
    expect(screen.getByText('728')).toBeInTheDocument();
    expect(screen.getByText('4,880')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Relief food in Turkana, Oyugis and Nyakach' })).toBeInTheDocument();
    expect(screen.getByText(/Disadvantaged and vulnerable families were reached with relief food/i)).toBeInTheDocument();
    expect(screen.getByText('923')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Leadership seminars and workshops' })).toBeInTheDocument();
    expect(screen.getByText(/923 school administrators, church leaders, and community leaders/i)).toBeInTheDocument();
    expect(screen.queryByText(/teenage girls|sanitary and hygiene supplies|1,200/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Education: Teacher Development' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Education outcomes, including teacher development, appear first/i)
    ).toBeInTheDocument();
  });

  it('renders a gallery section heading', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByRole('heading', { level: 2, name: 'Impact in Pictures' })).toBeInTheDocument();
  });

  it('renders the matched January 2019 and March 2023 photographs in the gallery', () => {
    render(<SuccessStoriesPage />);
    const galleryContainer = screen.getByLabelText('Impact photo gallery');
    const imageElements = galleryContainer.querySelectorAll('img');
    expect(imageElements).toHaveLength(9);
    imageElements.forEach((img) => {
      expect(img.getAttribute('src')).not.toBe('');
      expect(img.getAttribute('src')).not.toBeNull();
      expect(img.parentElement).toHaveClass('relative');
    });
    expect(
      within(galleryContainer).getByRole('img', {
        name: 'Pupils work around tables in a classroom in a January 2019 SeedPower photograph.',
      })
    ).toBeInTheDocument();
    expect(
      within(galleryContainer).getByRole('img', {
        name: 'Pupils and community members gather outside a SeedPower school in a March 2023 photograph.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Children gather outdoors beside a building in a 2019 SeedPower photograph.',
      })
    ).toBeInTheDocument();
    expect(
      within(galleryContainer).getByRole('img', {
        name: 'A pupil receives an eye screening while a healthcare worker operates diagnostic equipment.',
      })
    ).toBeInTheDocument();
    expect(
      within(galleryContainer).getByRole('img', {
        name: 'Welcome signs at SeedPower School announce a visiting dental team and free dental services.',
      })
    ).toBeInTheDocument();
    expect(
      within(galleryContainer).getByRole('img', {
        name: 'An outreach team stands beside a van in a dry rural landscape.',
      })
    ).toBeInTheDocument();
  });

  it('does not invent individual case studies or testimonials', () => {
    render(<SuccessStoriesPage />);
    // No invented names, quotes, or personal testimonials
    expect(screen.queryByText(/said|testified|shared|quote/i)).not.toBeInTheDocument();
  });

  it('does not display Turkana family figures', () => {
    render(<SuccessStoriesPage />);
    expect(screen.queryByText(/2,460|1,260|680/)).not.toBeInTheDocument();
  });

  it('renders donate CTA linking to /give/donate', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByRole('link', { name: /donate now/i })).toHaveAttribute('href', '/give/donate');
  });

  it('renders volunteer CTA linking to /get-involved/volunteer', () => {
    render(<SuccessStoriesPage />);
    expect(screen.getByRole('link', { name: /volunteer/i })).toHaveAttribute('href', '/get-involved/volunteer');
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<SuccessStoriesPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
