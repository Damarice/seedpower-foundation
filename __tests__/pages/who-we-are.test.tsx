/**
 * Tests for the Who We Are page — /who-we-are
 *
 * Covers:
 *   - Rendering without error
 *   - Single H1 "Who We Are"
 *   - Mission and vision text
 *   - All six core values present
 *   - Both founders and their roles
 *   - All five advisory board members present
 *   - Disputed registration number absent
 *   - Stale "sixth year" wording absent
 *   - Section accessible names
 *   - axe accessibility check
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import WhoWeArePage from '@/app/(content)/who-we-are/page';

expect.extend(toHaveNoViolations);

jest.mock('next/navigation', () => ({
  usePathname: () => '/who-we-are',
}));

describe('WhoWeArePage', () => {
  it('renders without error', () => {
    render(<WhoWeArePage />);
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 with the text "Who We Are"', () => {
    render(<WhoWeArePage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Who We Are');
  });

  it('keeps the hero to its heading, short description and community photograph', () => {
    render(<WhoWeArePage />);
    const hero = screen.getByRole('region', { name: 'Who We Are' });

    expect(
      screen.getByText(
        'Education for vulnerable children, especially children with special needs, is central to our work with young people and communities.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'SeedPower community members gather outside a school building.',
      })
    ).toBeInTheDocument();
    expect(hero.querySelectorAll('a')).toHaveLength(0);
    expect(hero.querySelectorAll('h1')).toHaveLength(1);
  });

  it('renders the mission statement', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByText(/empower vulnerable communities through education, resources and skills/i)
    ).toBeInTheDocument();
  });

  it('renders the requested organization introduction and tagline', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByText(
        'SeedPower Foundation is a non-profit Community Based Organization committed to transforming lives through community empowerment.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Founded in 2018, we exist to uplift and empower vulnerable children, youth, and women in our communities.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'We believe every person is created with purpose. Our work is to plant seeds of hope, opportunity, and knowledge — and nurture them until lives are changed.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Planting Seeds of Hope, Nurturing Potential, Transforming Lives.'
      )
    ).toBeInTheDocument();
  });

  it('renders the complete Statement of Faith and scripture citation', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Statement of Faith' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Rooted in our faith in Jesus Christ, we believe that God calls us/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/our responsibility is to plant and nurture, but it is God who gives the growth/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I planted the seed, Apollos watered it, but God has been making it grow/i)
    ).toBeInTheDocument();
    expect(screen.getByText('— 1 Corinthians 3:6–7 (NIV)')).toBeInTheDocument();
  });

  it('renders the vision statement', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByText(/equitable access to sustainable livelihoods/i)
    ).toBeInTheDocument();
  });

  it('renders Our Mission as an H2', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Mission' })
    ).toBeInTheDocument();
  });

  it('renders all five core values and their descriptions', () => {
    render(<WhoWeArePage />);
    const values = [
      {
        name: 'Christ-Centered Faith',
        description:
          "We love Jesus, grow in faith and follow God's Word in all that we do.",
      },
      {
        name: 'Character and Integrity',
        description:
          'We are honest, kind, respectful and responsible, choosing to do what is right at all times.',
      },
      {
        name: 'Academic Excellence',
        description:
          'We love learning, think creatively, give our best and develop our God-given abilities.',
      },
      {
        name: 'Servant Leadership',
        description:
          'We lead with love and humility, help others and make our world a better place.',
      },
      {
        name: 'Stewardship',
        description:
          "We value and care for our time, talents, resources and God's creation.",
      },
    ];
    for (const value of values) {
      expect(screen.getByText(value.name)).toBeInTheDocument();
      expect(screen.getByText(value.description)).toBeInTheDocument();
    }
  });

  it('renders Our Values as an H2', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Values' })
    ).toBeInTheDocument();
  });

  it('renders Beldon Okeyo as an H3 with his role', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getAllByRole('heading', { level: 3, name: 'Beldon Okeyo' }).length
    ).toBeGreaterThanOrEqual(2);
    // The founders share the Co-Executive Director role.
    const roleEls = screen.getAllByText(/Co-Executive Director, Co-Founder/i);
    expect(roleEls.length).toBeGreaterThanOrEqual(2);
  });

  it('renders Peter Opinya as an H3 with his role', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getAllByRole('heading', { level: 3, name: 'Peter Opinya' }).length
    ).toBeGreaterThanOrEqual(2);
  });

  it('renders Our Founders as an H2', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Founders' })
    ).toBeInTheDocument();
  });

  it('presents the updated founders’ background in four paragraphs', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByText(
        'Beldon Okeyo and Peter Opinya, co-founders of SeedPower Foundation, bring over 14 years of experience in serving and empowering vulnerable communities.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Inspired by their shared childhood experiences, extensive community engagement, professional training and exposure to educational institutions across Africa and the United States/
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Driven by their faith in God and passion for giving back to society, they established SeedPower Foundation in September 2018, with official registration following in 2019/
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Their vision is to empower individuals and communities to realise their God-given potential, overcome barriers and become agents of positive and lasting transformation within their own communities/
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/more than 13 years of experience working with vulnerable communities/i)
    ).not.toBeInTheDocument();
  });

  it('renders all five advisory board member names', () => {
    render(<WhoWeArePage />);
    const members = [
      'Jean Karsten Winfrey',
      'Jim Grinnell',
      'Laura Grinnell',
      'Linda Steed',
      'Keith Winfrey',
    ];
    for (const member of members) {
      expect(screen.getByText(member)).toBeInTheDocument();
    }
  });

  it('renders Advisory Board as an H2', () => {
    render(<WhoWeArePage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Advisory Board' })
    ).toBeInTheDocument();
  });

  it('keeps the Advisory Board overview in one compact paragraph', () => {
    render(<WhoWeArePage />);
    const overview = screen.getByText(
      /The Board promotes, supports and enhances SeedPower's vision/i
    );

    expect(overview.tagName).toBe('P');
    expect(overview).toHaveTextContent(/serve without pay/i);
    expect(overview).toHaveTextContent(/additional knowledge, skills and abilities/i);
  });

  it('preserves the existing section order and ends with the CTA', () => {
    render(<WhoWeArePage />);
    const regions = screen.getAllByRole('region');

    expect(regions.map((region) => region.getAttribute('aria-label') || region.querySelector('h1, h2')?.textContent?.trim())).toEqual([
      'Who We Are',
      'Our Story',
      'Statement of Faith',
      'Our Founders',
      'Our mission, vision and aim',
      'Our Values',
      'Advisory Board',
      "Support SeedPower's work",
    ]);
  });

  it('offers Donate and Contact Us links in the closing CTA', () => {
    render(<WhoWeArePage />);
    const cta = screen.getByRole('region', { name: "Support SeedPower's work" });

    expect(screen.getByRole('link', { name: 'Donate' })).toHaveAttribute(
      'href',
      '/give/donate'
    );
    expect(screen.getByRole('link', { name: 'Contact Us' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(cta).toBeInTheDocument();
  });

  it('does not display the disputed registration number SRD/KK/121731/2019', () => {
    render(<WhoWeArePage />);
    expect(screen.queryByText(/SRD\/KK\/121731\/2019/)).not.toBeInTheDocument();
  });

  it('does not display the disputed registration number DSD/43/245/02/82873', () => {
    render(<WhoWeArePage />);
    expect(screen.queryByText(/DSD\/43\/245\/02\/82873/)).not.toBeInTheDocument();
  });

  it('does not use the stale sixth-year wording', () => {
    render(<WhoWeArePage />);
    expect(screen.queryByText(/sixth year/i)).not.toBeInTheDocument();
  });

  it('renders identified portraits for both founders', () => {
    render(<WhoWeArePage />);
    // Each portrait image has an accessible name identifying the person.
    expect(
      screen.getByRole('img', { name: /beldon okeyo.*co-executive director/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /peter opinya.*co-executive director/i })
    ).toBeInTheDocument();
    const founderAlts = [
      /beldon okeyo.*co-executive director/i,
      /peter opinya.*co-executive director/i,
    ];
    for (const pattern of founderAlts) {
      const image = screen.getByRole('img', { name: pattern });
      expect(image.parentElement).toHaveClass('relative');
      expect(image).toHaveClass('object-top');
    }
  });

  it('renders identified portraits for all seven board members', () => {
    render(<WhoWeArePage />);
    const boardAlts = [
      /beldon okeyo, board member/i,
      /peter opinya, board member/i,
      /jean karsten winfrey/i,
      /jim grinnell/i,
      /laura grinnell/i,
      /linda steed/i,
      /keith winfrey/i,
    ];
    for (const pattern of boardAlts) {
      expect(screen.getByRole('img', { name: pattern }).parentElement).toHaveClass('relative');
    }
  });

  it('sections have accessible names via aria-labelledby', () => {
    render(<WhoWeArePage />);
    // The page-header section is labelled by the H1
    expect(screen.getByRole('region', { name: /who we are/i })).toBeInTheDocument();
    // Founders section
    expect(screen.getByRole('region', { name: /our founders/i })).toBeInTheDocument();
    // Advisory board section
    expect(screen.getByRole('region', { name: /advisory board/i })).toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<WhoWeArePage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
