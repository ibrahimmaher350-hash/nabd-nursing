/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.blogger.com',
      },
      {
        protocol: 'https',
        hostname: '**.blogspot.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  // Permanent 301 Redirects for SEO & Clean Navigation
  async redirects() {
    return [
      {
        source: '/first-aid',
        destination: '/medical-guide',
        permanent: true,
      },
      {
        source: '/prescriptions',
        destination: '/medical-guide',
        permanent: true,
      },
      {
        source: '/offers',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/blood-bank',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blood-bank/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/google',
        destination: 'https://www.google.com/maps?cid=5325589470711852832',
        permanent: true,
      },
      {
        source: '/review',
        destination:
          'https://search.google.com/local/writereview?placeid=ChIJnQQyR_vv-RQRIC9XTWhL6Ek',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      // 0. Service worker: never cache it, so a deploy is noticed on the next check
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      // 1. General SEO & Security headers for all public routes
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-Robots-Tag',
            value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          },
          {
            key: 'openai-business-profile',
            value: 'openai-business-profile=UmVddSW8WPOTf6JeXU9BLRp0qu3sthheIA-a7kvL71Y',
          },
        ],
      },
      // 2. Override for Private & Internal admin/api/app/login routes: NEVER index
      {
        source: '/(admin|api|dashboard|settings|patients|appointments|app|login)/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/login',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
    ]
  },
}

export default nextConfig
