import type { NextConfig } from 'next'

// Where the "Download CV" button points. Set RESUME_URL in Vercel to update it
// without a code change.
const RESUME_URL =
  process.env.RESUME_URL ??
  'https://drive.google.com/file/d/1HLPyjYOBsWlV_XjKdPTlFdf1DdEZQnX6/view?usp=sharing'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Most visitors arrive once, so inlining the (small) Tailwind CSS beats caching it.
  experimental: { inlineCss: true },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return [
      { source: '/resume', destination: RESUME_URL, permanent: false },
      // The old vercel.app address moves to the custom domain.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'yamil-abraham.vercel.app' }],
        destination: 'https://yamilabraham.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
