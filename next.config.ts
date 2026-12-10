import type { NextConfig } from 'next'

// Where the "Download CV" button points. Set RESUME_URL in Vercel to update it
// without a code change.
const RESUME_URL =
  process.env.RESUME_URL ??
  'https://drive.google.com/file/d/1uFdlEn9lwgg0fq5ryYyCBdSMewerR6r9/view?usp=sharing'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return [{ source: '/resume', destination: RESUME_URL, permanent: false }]
  },
}

export default nextConfig
