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
        source: '/(admin|dashboard|settings|patients|appointments|app|login)/:path*',
        destination: '/booking',
        permanent: false,
      },
      {
        source: '/(admin|dashboard|settings|patients|appointments|app|login)',
        destination: '/booking',
        permanent: false,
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
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'Content-Security-Policy-Report-Only', value: "default-src 'self'; base-uri 'self'; frame-ancestors 'none'; object-src 'none'; img-src 'self' data: blob: https:; media-src 'self' blob: https:; font-src 'self' data: https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://www.gstatic.com https://apis.google.com; connect-src 'self' https: wss:; frame-src https://www.google.com https://www.facebook.com https://www.googletagmanager.com; worker-src 'self' blob:; manifest-src 'self'" },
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
      // API routes are never indexed.
      {
        source: '/api/:path*',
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
