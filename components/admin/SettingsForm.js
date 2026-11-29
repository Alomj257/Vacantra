'use client';
import { useEffect, useState } from 'react';
import { api } from './api';
import { Text, Select, Area, Check } from './Field';
import Icon from '@/components/Icon';
import Loader from '@/components/Loader';

const PROVIDERS = ['adsense', 'adsterra', 'off'];

export default function SettingsForm() {
  const [f, setF] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));
  useEffect(() => { api('/api/admin/settings').then((d) => setF(d.item)).catch((e) => setMsg({ t: 'err', m: e.message })); }, []);

  async function save(e) {
    e.preventDefault(); setBusy(true); setMsg(null);
    try { await api('/api/admin/settings', { method: 'PUT', body: f }); setMsg({ t: 'ok', m: 'Settings saved. Changes are live on the website.' }); }
    catch (err) { setMsg({ t: 'err', m: err.message }); }
    finally { setBusy(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }
  if (!f) return <div className="page-loader"><Loader /></div>;
  return (
    <form className="form" onSubmit={save}>
      <div className="admin-top"><h1><Icon name="settings" size={22} />Settings &amp; Ads</h1></div>
      {msg ? <div className={`alert ${msg.t}`} style={{ marginBottom: 12 }} role="status">{msg.m}</div> : null}

      <div className="form-card"><h3><Icon name="phone" size={16} />Contact information</h3><div className="form-grid">
        <Text label="Public email" type="email" value={f.contactEmail} onChange={set('contactEmail')} hint="Shown in the header drawer, footer, contact and post-a-job pages." />
        <Text label="Phone / WhatsApp number" value={f.contactPhone} onChange={set('contactPhone')} placeholder="+917086955187" hint="Include the country code. Used for call and WhatsApp links." />
        <Text label="Office address / map location" value={f.address} onChange={set('address')} placeholder="Kolkata, West Bengal, India" hint="Shown on the Contact page and used for the Google map." />
        <Text label="Support hours" value={f.officeHours} onChange={set('officeHours')} placeholder="Mon to Sat, 10:00 AM to 6:00 PM IST" />
      </div></div>

      <div className="form-card"><h3><Icon name="globe" size={16} />Site</h3><div className="form-grid">
        <Text label="Site name" value={f.siteName} onChange={set('siteName')} />
        <Text label="Tagline" value={f.tagline} onChange={set('tagline')} />
        <Text label="Google Search Console verification code" value={f.googleVerification} onChange={set('googleVerification')} hint="Only the content value of the meta tag." />
        <Text label="Google Analytics ID" value={f.gaId} onChange={set('gaId')} placeholder="G-XXXXXXXXXX" />
      </div></div>

      <div className="form-card"><h3><Icon name="eye" size={16} />Visitor count</h3>
        <div className="form-grid">
          <Check label="Show the total unique visitor count in the website footer" checked={f.showVisitorCount} onChange={set('showVisitorCount')} full />
        </div>
        <div className="hint">Visitors are counted anonymously, once per person per day. The admin dashboard always shows the full statistics.</div>
      </div>

      <div className="form-card"><h3><Icon name="megaphone" size={16} />Ads: show / hide</h3>
        <div className="notice" style={{ marginBottom: 12 }}>The site has only <b>two reserved ad placements</b>: <b>In-content</b> (inside job lists and above the footer of articles) and <b>Sidebar</b>. Assign each to AdSense, Adsterra or Off.</div>
        <div className="form-grid">
          <Check label="Show ad sections on the website (master switch)" checked={f.adsVisible} onChange={set('adsVisible')} full />
          <Check label="Show labelled placeholders when an ad is not live yet" checked={f.showPlaceholders} onChange={set('showPlaceholders')} full />
          <Select label="In-content placement uses" value={f.inlineProvider} onChange={set('inlineProvider')} options={PROVIDERS} />
          <Select label="Sidebar placement uses" value={f.sidebarProvider} onChange={set('sidebarProvider')} options={PROVIDERS} />
        </div>
      </div>

      <div className="form-card"><h3><Icon name="chart" size={16} />Google AdSense</h3><div className="form-grid">
        <Check label="AdSense approved: load the AdSense script" checked={f.adsenseEnabled} onChange={set('adsenseEnabled')} full />
        <Text full label="Publisher ID" value={f.adsenseClient} onChange={set('adsenseClient')} placeholder="ca-pub-1234567890123456" />
        <Text label="In-content ad unit slot ID" value={f.slotInline} onChange={set('slotInline')} placeholder="1234567890" />
        <Text label="Sidebar ad unit slot ID" value={f.slotSidebar} onChange={set('slotSidebar')} placeholder="1234567890" />
        <Area label="ads.txt content (optional)" rows={3} value={f.adsTxt} onChange={set('adsTxt')} hint="Leave empty to auto-generate the AdSense line. Add Adsterra lines here too. Served at /ads.txt." />
      </div></div>

      <div className="form-card"><h3><Icon name="chart" size={16} />Adsterra</h3>
        <div className="notice warn" style={{ marginBottom: 12 }}>Paste the banner code from your Adsterra dashboard (Banner / Native Banner). Use a size that fits: 728×90 or 320×50 for in-content, 300×250 for sidebar. Avoid pop-under and social-bar formats, they harm user experience and AdSense approval.</div>
        <div className="form-grid">
          <Area label="In-content banner code" rows={4} value={f.adsterraInlineCode} onChange={set('adsterraInlineCode')} placeholder="<script>atOptions = {…}</script><script src=…invoke.js></script>" />
          <Text label="Width (px)" type="number" value={f.adsterraInlineW} onChange={(v) => set('adsterraInlineW')(Number(v))} />
          <Text label="Height (px)" type="number" value={f.adsterraInlineH} onChange={(v) => set('adsterraInlineH')(Number(v))} />
          <Area label="Sidebar banner code" rows={4} value={f.adsterraSidebarCode} onChange={set('adsterraSidebarCode')} />
          <Text label="Width (px)" type="number" value={f.adsterraSidebarW} onChange={(v) => set('adsterraSidebarW')(Number(v))} />
          <Text label="Height (px)" type="number" value={f.adsterraSidebarH} onChange={(v) => set('adsterraSidebarH')(Number(v))} />
        </div>
      </div>

      <div className="form-card"><h3><Icon name="link" size={16} />Social links</h3><div className="form-grid">
        {['linkedin', 'twitter', 'facebook', 'instagram', 'youtube', 'telegram'].map((k) => <Text key={k} label={k[0].toUpperCase() + k.slice(1) + ' URL'} value={f[k]} onChange={set(k)} placeholder="https://" />)}
      </div></div>

      <div className="sticky-actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : <><Icon name="check" size={15} />Save settings</>}</button></div>
    </form>
  );
}
