/** @type {import('next').NextConfig} */
// FIXED → CORS wildcard+credentials, wildcard image host, and missing security headers.
const ALLOWED_ORIGIN = process.env.APP_ORIGIN || 'https://taskflow.example';

const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          // FIXED → WEB_CONFIG_CORS_WILDCARD_CREDENTIALS: explicit allowlisted origin,
          // never `*` together with credentials.
          { key: 'Access-Control-Allow-Origin', value: ALLOWED_ORIGIN },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
      {
        // FIXED → WEB_CONFIG_MISSING_SECURITY_HEADERS: full baseline security headers.
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: "default-src 'self'; img-src 'self' https:; script-src 'self'; style-src 'self' 'unsafe-inline'" },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  images: {
    // FIXED → WEB_CONFIG_NEXT_IMAGE_WILDCARD: explicit host allowlist, no wildcard.
    remotePatterns: [{ protocol: 'https', hostname: 'witzlffegrlftvjdtdpz.supabase.co' }],
  },
};

module.exports = nextConfig;
