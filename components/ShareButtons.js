'use client';
import { useState } from 'react';
import Icon from './Icon';

export default function ShareButtons({ url, title }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  }
  return (
    <div className="chips" aria-label="Share this page">
      <a className="chip" href={`https://wa.me/?text=${enc(title + ' ' + url)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a className="chip" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a className="chip" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer">X</a>
      <a className="chip" href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer">Telegram</a>
      <button type="button" className="chip" onClick={copy}><Icon name="link" size={13} /> {copied ? 'Copied!' : 'Copy link'}</button>
    </div>
  );
}
