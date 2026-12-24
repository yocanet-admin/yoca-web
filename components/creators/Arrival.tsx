'use client';

import { useEffect } from 'react';
import { arrive } from '@/lib/creators/measure';

/** Reads the campaign of the landing address (lib/creators/measure.ts). */
export default function Arrival() {
  useEffect(() => arrive(window.location.search), []);
  return null;
}
