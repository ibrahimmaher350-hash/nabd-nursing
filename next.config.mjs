/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  experimental: {
    // Tree-shake icon/animation barrels so pages ship less JS.
    optimizePackageImports: ['@heroicons/react', 'lucide-react', 'framer-motion'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536],
    imageSizes: [56, 96, 128, 220, 340, 450, 500],
    minimumCacheTTL: 31536000,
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
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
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
            key: 'openai-business-profile',
            value: 'openai-business-profile=UmVddSW8WPOTf6JeXU9BLRp0qu3sthheIA-a7kvL71Y',
          },
        ],
      },
      // API routes and the offline fallback are never indexed.
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/offline',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      // Long-lived caching for static brand assets (filenames are stable;
      // the share image is versioned by name).
      {
        source: '/(icons|images)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/og-image-1200x630.jpg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/(llms.txt|llms-full.txt)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400',
          },
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
        ],
      },
    ]
  },
}

export default nextConfig
