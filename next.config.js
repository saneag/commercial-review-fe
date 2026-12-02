// /api and /uploads are proxied to the backend. In `next dev` that is the local API;
// API_INTERNAL_URL overrides either default.
const apiOrigin =
  process.env.API_INTERNAL_URL ||
  (process.env.NODE_ENV === 'development'
    ? 'http://localhost:5100'
    : 'http://commercial-review-api:8080');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  output: 'standalone',
  env: {
    APP_COMMIT: process.env.GIT_COMMIT || 'unknown',
    APP_BUILT_AT: process.env.BUILT_AT || '',
  },
  compiler: {
    styledComponents: true,
  },
  experimental: { cpus: 1 },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: apiOrigin + '/api/:path*',
      },
      {
        source: '/uploads/:path*',
        destination: apiOrigin + '/uploads/:path*',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/businesses',
        permanent: false,
      },
      {
        source: '/settings',
        destination: '/profile',
        permanent: false,
      },
      {
        source: '/profile/business/create',
        destination: '/dashboard/businesses/create',
        permanent: false,
      },
      {
        source: '/profile/business/:businessId/edit',
        destination: '/dashboard/businesses/:businessId/edit',
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'interconblobstorage.blob.core.windows.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
