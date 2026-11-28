'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';

const KEY = 'vacantra_saved';
export const getSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };

export default function SaveButton({ slug, label = false }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(getSaved().includes(slug)); }, [slug]);
  function toggle(e) {
    e.preventDefault(); e.stopPropagation();
    const list = getSaved();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setSaved(next.includes(slug));
  }
  return (
    <button type="button" className={`${label ? 'btn btn-outline btn-sm' : 'save-btn'}${saved ? ' saved' : ''}`} onClick={toggle} aria-pressed={saved} aria-label={saved ? 'Remove from saved jobs' : 'Save job'}>
      <Icon name="bookmark" size={label ? 15 : 18} style={saved ? { fill: 'currentColor' } : undefined} />
      {label ? (saved ? 'Saved' : 'Save') : null}
    </button>
  );
}
