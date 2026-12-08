import type { ReactNode } from 'react';

export function AdvisoryBoardCarousel({ children }: { children: ReactNode }) {
  return (
    <div
      role="group"
      aria-label="Advisory Board members"
      className="grid grid-cols-1 gap-5 tablet:grid-cols-2 desktop:grid-cols-4"
    >
      {children}
    </div>
  );
}
