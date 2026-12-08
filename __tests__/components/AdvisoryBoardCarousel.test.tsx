import React from 'react';
import { render, screen } from '@testing-library/react';
import { AdvisoryBoardCarousel } from '@/components/sections/AdvisoryBoardCarousel';

describe('AdvisoryBoardCarousel', () => {
  it('renders advisory board members in a responsive four-column grid', () => {
    render(
      <AdvisoryBoardCarousel>
        <article>First member</article>
        <article>Second member</article>
        <article>Third member</article>
        <article>Fourth member</article>
      </AdvisoryBoardCarousel>
    );

    const grid = screen.getByRole('group', { name: 'Advisory Board members' });
    expect(grid).toHaveClass('desktop:grid-cols-4');
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });
});
