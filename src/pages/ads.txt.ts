import { ADSENSE_ACTIVE, ADSENSE_ID } from '../lib/monetization/config';
// Authorized seller record only when a real publisher ID is configured
// and ads are active; otherwise an honest comment, never a placeholder ID.
export function GET() {
  const body = ADSENSE_ACTIVE
    ? `google.com, ${ADSENSE_ID.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`
    : '# No authorized sellers configured yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
