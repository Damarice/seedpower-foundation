import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { ImpactGallery, type ImpactGalleryItem } from '@/components/sections/ImpactGallery';

const firstItem: ImpactGalleryItem = {
  label: 'First photo',
  caption: 'January 2019',
  imageSrc: '/images/first.jpg',
  imageAlt: 'Students working in a classroom.',
};
const secondItem: ImpactGalleryItem = {
  label: 'Second photo',
  caption: 'March 2023',
  imageSrc: '/images/second.jpg',
  imageAlt: 'A school community gathers outside.',
};
const items = [firstItem, secondItem];

const originalShowModal = HTMLDialogElement.prototype.showModal;
const originalClose = HTMLDialogElement.prototype.close;

beforeEach(() => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    },
  });
});

afterEach(() => {
  if (originalShowModal) {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value: originalShowModal,
    });
  } else {
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  }
  if (originalClose) {
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value: originalClose,
    });
  } else {
    Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
  }
});

describe('ImpactGallery', () => {
  it('opens a photo viewer and supports keyboard navigation and closing', async () => {
    render(<ImpactGallery items={items} />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Open full-size photo: January 2019' })
    );

    const dialog = screen.getByRole('dialog', { name: 'Impact photo viewer' });
    expect(
      within(dialog).getByRole('img', { name: firstItem.imageAlt })
    ).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(
      within(dialog).getByRole('img', { name: secondItem.imageAlt })
    ).toBeInTheDocument();
    expect(within(dialog).getByText('March 2023 · 2 of 2')).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close photo viewer' }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 220));
    });
    expect(screen.queryByRole('dialog', { name: 'Impact photo viewer' })).not.toBeInTheDocument();
  });

  it('closes the photo viewer when Escape is pressed', async () => {
    render(<ImpactGallery items={items} />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Open full-size photo: January 2019' })
    );

    const dialog = screen.getByRole('dialog', { name: 'Impact photo viewer' });
    fireEvent.keyDown(dialog, { key: 'Escape' });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 220));
    });

    expect(screen.queryByRole('dialog', { name: 'Impact photo viewer' })).not.toBeInTheDocument();
  });
});
