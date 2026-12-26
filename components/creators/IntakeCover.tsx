'use client';

import { useLayoutEffect } from 'react';
import { chosenCover } from '@/components/creators/stage/Cover';

/**
 * The application page of creators shows the portrait of the cover chosen on the home page, from its very first
 * frame (a layout effect: before the paint, and before the travelling photograph looks for its place). A direct
 * visit keeps the first portrait. Only the picture changes: no field, no record and no event knows about it.
 */
export default function IntakeCover() {
  useLayoutEffect(() => {
    const faces = Array.from(document.querySelectorAll<HTMLElement>('.cr-intake-face'));
    const mine = faces.find((one) => one.dataset.cover === chosenCover.key);
    if (!mine) return;
    faces.forEach((one) => one.toggleAttribute('data-on', one === mine));
    const image = mine.querySelector('img');
    if (image) image.loading = 'eager';
  }, []);
  return null;
}
