/**
 * Yoca — the service detail pages (/services/[slug], all four locales).
 * One list for the page itself and the sitemap, so a new service is never
 * live but missing from the sitemap.
 * slug → [service item index, umbrella group index] in the i18n dictionary,
 * scene = the story its live screen plays (components/live/scenes.ts),
 * icons = one picture per step of "How this becomes real" (components/live/icons.ts).
 */
export const SERVICE_PAGES: ReadonlyArray<{ slug: string; item: number; group: number; scene: string; icons: string[] }> = [
  { slug: 'brand-strategy-identity', item: 0, group: 0, scene: 'brand', icons: ['i-target', 'i-speech', 'i-mark', 'i-touch'] },
  { slug: 'web-digital-experiences', item: 1, group: 1, scene: 'web', icons: ['i-map', 'i-wire', 'i-page', 'i-code', 'i-bars'] },
  { slug: 'growth-performance', item: 2, group: 1, scene: 'growth', icons: ['i-magnet', 'i-click', 'i-bars', 'i-sliders'] },
  { slug: 'creative-production', item: 3, group: 0, scene: 'media', icons: ['i-bulb', 'i-grid', 'i-camera', 'i-sizes', 'i-send'] },
  { slug: 'ai-automation', item: 4, group: 2, scene: 'flow', icons: ['i-bolt', 'i-gear', 'i-chip', 'i-eye', 'i-send'] },
  { slug: 'digital-product-development', item: 5, group: 2, scene: 'product', icons: ['i-question', 'i-nodes', 'i-proto', 'i-code', 'i-loop'] },
  { slug: 'ugc-creator-content', item: 6, group: 0, scene: 'creator', icons: ['i-brief', 'i-person', 'i-camera', 'i-cut', 'i-ab'] },
];
