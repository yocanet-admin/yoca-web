import { withSentryConfig } from '@sentry/nextjs';

const isDev = process.env.NODE_ENV !== 'production';
const isPreview = process.env.VERCEL_ENV === 'preview';

/** Only this project's Supabase host is allowed as a remote origin (images, API, realtime). */
const supabaseUrl = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '');
  } catch {
    return null;
  }
})();
const supabaseHost = supabaseUrl?.host ?? '';
// Production is always https; the local integration stack (tests/integration) is a
// plain-http gateway, so the scheme follows the configured URL instead of being forced.
const supabaseSecure = supabaseUrl?.protocol !== 'http:';
const supabaseOrigins = supabaseHost
  ? `${supabaseSecure ? 'https' : 'http'}://${supabaseHost} ${supabaseSecure ? 'wss' : 'ws'}://${supabaseHost}`
  : '';

/**
 * Content-Security-Policy (phase 1).
 * - script-src keeps 'unsafe-inline' because Next 14 streams inline bootstrap
 *   scripts without nonces; remote scripts are still restricted to GA and Vercel.
 * - style-src keeps 'unsafe-inline' for framer-motion's SSR style attributes.
 * - Sources are the ones actually used by the site (GA and the Meta Pixel via consent, Vercel
 *   Analytics, Supabase Storage/REST, Calendly iframe on /contact, blob/data for
 *   the admin document previews).
 * Set CSP_REPORT_ONLY=1 to switch to report-only mode without a code change.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://connect.facebook.net https://va.vercel-scripts.com${isPreview ? ' https://vercel.live' : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigins} https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://www.facebook.com`,
  "font-src 'self' data:",
  // Creators films uploaded in the panel are served from this project's private bucket (signed addresses).
  `media-src 'self' blob: ${supabaseOrigins}`,
  `connect-src 'self' ${supabaseOrigins} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://va.vercel-scripts.com${isPreview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
  `frame-src 'self' blob: data: https://calendly.com${isPreview ? ' https://vercel.live' : ''}`,
  "worker-src 'self' blob:",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
]
  .join('; ')
  .replace(/\s{2,}/g, ' ');

const cspHeaderName = process.env.CSP_REPORT_ONLY === '1' ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Creators checks in the browser too which database it may use (lib/creators/environment.ts).
  env: { CREATORS_STAGE: process.env.VERCEL_ENV ?? 'local' },
  poweredByHeader: false,
  // Local test stacks reach `next dev` through 127.0.0.1 as well as localhost.
  allowedDevOrigins: ['127.0.0.1'],
  // instrumentation.ts (GlitchTip server SDK) is loaded by default since Next 15.
  // Document PDFs read the embedded fonts and the original logo SVG from disk.
  outputFileTracingIncludes: {
      // pdfkit loads its built-in font metrics (Helvetica, used as the initial
      // font of every PDF) through package "imports" at runtime; the file tracer
      // does not see them, so they are listed here.
      '/api/admin/documents/**': ['./lib/documents/fonts/**', './public/brand/*.svg', './node_modules/pdfkit/js/standard-fonts/**', './node_modules/pdfkit/js/data/**'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Only this project's Supabase Storage public buckets (team photos, media);
      // a wildcard would let anyone route foreign images through the optimizer.
      ...(supabaseHost
        ? [{ protocol: supabaseSecure ? 'https' : 'http', hostname: supabaseUrl.hostname, ...(supabaseUrl.port ? { port: supabaseUrl.port } : {}), pathname: '/storage/v1/object/public/**' }]
        : []),
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: cspHeaderName, value: csp },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

// GlitchTip (Sentry protocol): server-side error reports only. No source map upload,
// no release creation, no build telemetry, no client bundle changes.
export default withSentryConfig(nextConfig, {
  silent: true,
  telemetry: false,
  sourcemaps: { disable: true },
  release: { create: false },
  autoInstrumentServerFunctions: true,
  autoInstrumentMiddleware: false,
  autoInstrumentAppDirectory: true,
  disableLogger: true,
});
