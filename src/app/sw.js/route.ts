/**
 * src/app/sw.js/route.ts
 * Serves the service worker at /sw.js with the deployed build id stamped in,
 * so every deploy produces a byte-different worker and installed copies update.
 */

import { buildServiceWorker } from '@/pwa/service-worker'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export function GET() {
  return new Response(buildServiceWorker(), {
    status: 200,
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Service-Worker-Allowed': '/',
    },
  })
}
