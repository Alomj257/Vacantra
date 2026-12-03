import { cache } from 'react';
import { getSettings } from '@/lib/data';
import AdUnit from './AdUnit';
import AdsterraFrame from './AdsterraFrame';

const settings = cache(getSettings);
const cap = (p) => p[0].toUpperCase() + p.slice(1);

// Only two reserved placements exist: "inline" (inside the job list / content) and "sidebar".
// Each placement is assigned to AdSense, Adsterra or Off in Admin → Settings & Ads.
export default async function AdSlot({ position = 'inline' }) {
  const s = await settings();
  if (!s.adsVisible) return null;
  const provider = s[`${position}Provider`] || 'off';
  if (provider === 'off') return null;

  let live = null;
  if (provider === 'adsense') {
    const slot = s[`slot${cap(position)}`];
    if (s.adsenseEnabled && s.adsenseClient && slot) live = <AdUnit client={s.adsenseClient} slot={slot} />;
  } else if (provider === 'adsterra') {
    const code = s[`adsterra${cap(position)}Code`];
    if (code && code.trim()) live = <AdsterraFrame code={code} width={Number(s[`adsterra${cap(position)}W`]) || 300} height={Number(s[`adsterra${cap(position)}H`]) || 250} />;
  }

  if (!live) {
    if (!s.showPlaceholders) return null;
    return (
      <aside className={`ad ad-${position}`} aria-label="Advertisement placeholder">
        {/* <span className="ad-label">Advertisement</span> */}
        <div className="ad-ph"><b>{provider === 'adsense' ? 'Google AdSense' : 'Adsterra'}</b>reserved · {position === 'inline' ? 'in-content banner' : 'sidebar 300×250'}</div>
      </aside>
    );
  }
  return (
    <aside className={`ad ad-${position}`} aria-label="Advertisement">
      {/* <span className="ad-label">Advertisement</span> */}
      {live}
    </aside>
  );
}
