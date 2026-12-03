'use client';

import { useEffect, useRef, useState, type TouchEvent } from 'react';
import Image from 'next/image';

export interface ImpactGalleryItem {
  label: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

interface ImpactGalleryProps {
  items: readonly ImpactGalleryItem[];
}

export function ImpactGallery({ items }: ImpactGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex === null) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
  }, [activeIndex]);

  if (items.length === 0) return null;

  const activeItem = activeIndex === null ? null : items[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? 0 : (current - 1 + items.length) % items.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? 0 : (current + 1) % items.length
    );
  };

  const closeViewer = () => {
    if (isClosing) return;
    setIsClosing(true);
    const dialog = dialogRef.current;
    window.setTimeout(() => {
      dialog?.close();
      setIsClosing(false);
      setActiveIndex(null);
    }, 180);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const distance = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(distance) < 48) return;
    if (distance > 0) showPrevious();
    else showNext();
  };

  return (
    <>
      <div
        role="group"
        aria-label="Impact photo gallery"
        className="grid grid-cols-2 gap-x-4 gap-y-6 tablet:grid-cols-3 desktop:grid-cols-4"
      >
        {items.map((item, index) => (
          <figure key={item.label} className="m-0">
            <button
              type="button"
              aria-label={`Open full-size photo: ${item.caption}`}
              onClick={() => setActiveIndex(index)}
              className="group relative block w-full rounded-[var(--radius-md)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-brand)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-soft)] transition-transform duration-[var(--transition-std)] group-hover:scale-[1.025] group-focus-visible:scale-[1.025] motion-reduce:transition-none">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  quality={85}
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-[opacity,background-color] duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:bg-black/35 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:bg-black/35 group-focus-visible:opacity-100 motion-reduce:transition-none"
                >
                  <span className="rounded-full border border-white/70 bg-black/30 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                    View photo
                  </span>
                </div>
              </div>
            </button>
            <figcaption className="mt-2 font-[var(--font-body)] text-sm text-[var(--color-text-secondary)]">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Impact photo viewer"
        onClose={() => setActiveIndex(null)}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeViewer();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            closeViewer();
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showPrevious();
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            showNext();
          }
        }}
        className={[
          'impact-dialog-enter fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none',
          'bg-black/90 p-4 text-white backdrop:bg-black/80',
          isClosing ? 'impact-dialog-exit' : '',
        ].join(' ')}
      >
        {activeItem && activeIndex !== null && (
          <div className="mx-auto flex min-h-full w-full max-w-[1120px] flex-col justify-center">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                aria-label="Close photo viewer"
                onClick={closeViewer}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div
              className="grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 tablet:gap-5"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                aria-label="Previous photo"
                onClick={showPrevious}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <div className="relative mx-auto h-[min(70vh,720px)] w-full max-w-[960px]">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 767px) 78vw, 80vw"
                  quality={85}
                  loading="eager"
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                aria-label="Next photo"
                onClick={showNext}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
            <p aria-live="polite" className="mt-4 text-center text-sm text-white/90">
              {activeItem.caption} · {activeIndex + 1} of {items.length}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
