import { withSentryConfig } from '@sentry/nextjs';

const isDev = process.env.NODE_ENV !== 'production';
const isPreview = process.env.VERCEL_ENV === 'preview';

/** Only this project's Supabase host is allowed as a remote origin (images, API, realtime). */
const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').host;
  } catch {
    return '';
  }
})();
const supabaseOrigins = supabaseHost ? `https://${supabaseHost} wss://${supabaseHost}` : '';

/**
 * Content-Security-Policy (phase 1).
 * - script-src keeps 'unsafe-inline' because Next 14 streams inline bootstrap
 *   scripts without nonces; remote scripts are still restricted to GA and Vercel.
 * - style-src keeps 'unsafe-inline' for framer-motion's SSR style attributes.
 * - Sources are the ones actually used by the site (GA via consent, Vercel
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
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://va.vercel-scripts.com${isPreview ? ' https://vercel.live' : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigins} https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com`,
  "font-src 'self' data:",
  "media-src 'self' blob:",
  `connect-src 'self' ${supabaseOrigins} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://va.vercel-scripts.com${isPreview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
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
  poweredByHeader: false,
  experimental: {
    // Next 14: loads instrumentation.ts (GlitchTip server SDK).
    instrumentationHook: true,
    // Document PDFs read the embedded fonts and the original logo SVG from disk.
    outputFileTracingIncludes: {
      // pdfkit loads its built-in font metrics (Helvetica, used as the initial
      // font of every PDF) through package "imports" at runtime; the file tracer
      // does not see them, so they are listed here.
      '/api/admin/documents/**': ['./lib/documents/fonts/**', './public/brand/*.svg', './node_modules/pdfkit/js/standard-fonts/**', './node_modules/pdfkit/js/data/**'],
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Only this project's Supabase Storage public buckets (team photos, media);
      // a wildcard would let anyone route foreign images through the optimizer.
      ...(supabaseHost
        ? [{ protocol: 'https', hostname: supabaseHost, pathname: '/storage/v1/object/public/**' }]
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
