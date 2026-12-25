'use client';

import { useEffect, useState } from 'react';

/** True until the browser says that motion is welcome (server, reduced motion and data saver count as still). */
export function useStill() {
  const [still, setStill] = useState(true);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const read = () => setStill(query.matches || Boolean(saver));
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);
  return still;
}

/** Asks for one service in the list of the page. detail: its code. */
export const PICK_SERVICE = 'creators:service';

/** Archive only (components/creators/archive). */
export const OPEN_FILM = 'creators:film';
