/** @type {import('next').NextConfig} */
// NOTE (Veilguard test fixture): this config intentionally ships an insecure CORS
// policy and no real security headers.
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          // VULN → WEB_CONFIG_CORS_WILDCARD_CREDENTIALS: wildcard origin WITH credentials.
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
        ],
      },
      // VULN → WEB_CONFIG_MISSING_SECURITY_HEADERS: no CSP / HSTS / X-Frame-Options /
      // X-Content-Type-Options / Referrer-Policy / Permissions-Policy anywhere.
    ];
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }], // VULN → WEB_CONFIG_NEXT_IMAGE_WILDCARD
  },
};

module.exports = nextConfig;
