import type { Instrumentation } from 'next';

/** Next.js instrumentation hook: loads the GlitchTip (Sentry) server SDK on the Node.js runtime only. */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') await import('./sentry.server.config');
}

/**
 * Next 15: errors thrown while rendering Server Components / route handlers
 * reach this hook. Same scrubbed pipeline as the rest of the server SDK (the
 * allow-list in lib/observability/scrub.ts still decides what leaves).
 */
export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || !process.env.GLITCHTIP_DSN?.trim()) return;
  const Sentry = await import('@sentry/nextjs');
  Sentry.captureRequestError(...args);
};
