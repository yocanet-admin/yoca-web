/**
 * Yoca — the service detail pages (/services/[slug], all four locales).
 * One list for the page itself and the sitemap, so a new service is never
 * live but missing from the sitemap.
 * slug → [service item index, umbrella group index] in the i18n dictionary,
 * scene = the story its live screen plays (components/live/scenes.ts).
 */
export const SERVICE_PAGES: ReadonlyArray<{ slug: string; item: number; group: number; scene: string }> = [
  { slug: 'brand-strategy-identity', item: 0, group: 0, scene: 'brand' },
  { slug: 'web-digital-experiences', item: 1, group: 1, scene: 'web' },
  { slug: 'growth-performance', item: 2, group: 1, scene: 'growth' },
  { slug: 'creative-production', item: 3, group: 0, scene: 'media' },
  { slug: 'ai-automation', item: 4, group: 2, scene: 'flow' },
  { slug: 'digital-product-development', item: 5, group: 2, scene: 'product' },
  { slug: 'ugc-creator-content', item: 6, group: 0, scene: 'creator' },
];
