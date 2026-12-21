// Embedded Signup page: /bot/connect?config_id=...
import { signupPage } from '../../../lib/whatsapp-bot/signup-html.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return new Response(signupPage(), {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
