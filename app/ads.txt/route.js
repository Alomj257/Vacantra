import { getSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

// Serves /ads.txt. Uses the custom text from Admin → Settings, or builds the standard AdSense line
// from your publisher ID (ca-pub-XXXX → pub-XXXX).
export async function GET() {
  const s = await getSettings();
  let body = (s.adsTxt || '').trim();
  if (!body && s.adsenseClient) body = `google.com, ${s.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0`;
  return new Response(body ? body + '\n' : '# No ad networks configured yet.\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
}
