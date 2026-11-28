'use client';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';

// Custom dropdown (replaces the native <select>). Works inside plain GET forms too,
// because it renders a hidden input carrying the chosen value under `name`.
// options: ['A','B'] or [{ value, label }]. `placeholder` is shown as an optional "empty" first row.
export default function Select({ name, id, value, defaultValue = '', onChange, options = [], placeholder = '', emptyLabel, className = '', required = false, 'aria-label': ariaLabel }) {
  const uid = useId();
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = controlled ? value ?? '' : inner;
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const [hi, setHi] = useState(-1);
  const root = useRef(null);
  const list = useRef(null);
  const typed = useRef({ s: '', t: 0 });

  const items = useMemo(() => {
    const base = options.map((o) => (typeof o === 'object' ? o : { value: o, label: o }));
    return emptyLabel !== undefined ? [{ value: '', label: emptyLabel }, ...base] : base;
  }, [options, emptyLabel]);
  const selected = items.find((o) => o.value === current);

  const pick = useCallback((v) => {
    if (!controlled) setInner(v);
    onChange?.(v);
    setOpen(false);
  }, [controlled, onChange]);

  // The menu is portalled to <body> and positioned with fixed coordinates, so no sticky sidebar,
  // header or overflow:hidden parent can ever cover or clip it.
  const place = useCallback(() => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const below = window.innerHeight - r.bottom - 12;
    const above = r.top - 76; // keep clear of the sticky header
    const up = below < 200 && above > below;
    const room = Math.max(140, Math.min(300, up ? above : below));
    setPos({ left: r.left, width: Math.max(r.width, 180), maxHeight: room, up, ...(up ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }) });
  }, []);
  const openMenu = () => {
    place();
    setHi(Math.max(0, items.findIndex((o) => o.value === current)));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!root.current?.contains(e.target) && !list.current?.contains(e.target)) setOpen(false); };
    const scroll = (e) => { if (!list.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    window.addEventListener('scroll', scroll, true);
    window.addEventListener('resize', place);
    return () => { document.removeEventListener('pointerdown', away); window.removeEventListener('scroll', scroll, true); window.removeEventListener('resize', place); };
  }, [open, place]);

  useEffect(() => {
    if (open && hi >= 0) list.current?.children[hi]?.scrollIntoView({ block: 'nearest' });
  }, [open, hi]);

  function onKey(e) {
    const k = e.key;
    if (k === 'Tab') { setOpen(false); return; }
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) { e.preventDefault(); openMenu(); }
      return;
    }
    if (k === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (k === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(items.length - 1, h + 1)); }
    else if (k === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
    else if (k === 'Home') { e.preventDefault(); setHi(0); }
    else if (k === 'End') { e.preventDefault(); setHi(items.length - 1); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (items[hi]) pick(items[hi].value); }
    else if (k.length === 1) {
      const now = Date.now();
      typed.current.s = now - typed.current.t > 700 ? k.toLowerCase() : typed.current.s + k.toLowerCase();
      typed.current.t = now;
      const i = items.findIndex((o) => String(o.label).toLowerCase().startsWith(typed.current.s));
      if (i >= 0) setHi(i);
    }
  }

  const lid = `${uid}-list`;
  return (
    <div ref={root} className={`dd${open ? ' open' : ''} ${className}`.trim()}>
      {name ? <input type="hidden" name={name} value={current} /> : null}
      <button
        type="button" id={id} className={`dd-btn${selected && selected.value !== '' ? '' : ' empty'}`}
        role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={lid} aria-label={ariaLabel} aria-required={required || undefined}
        onClick={() => (open ? setOpen(false) : openMenu())} onKeyDown={onKey}
      >
        <span className="dd-val">{selected && selected.value !== '' ? selected.label : (selected?.label || placeholder || 'Select…')}</span>
        <Icon name="down" size={16} className="dd-caret" />
      </button>
      {open && pos && typeof document !== 'undefined' ? createPortal(
        <ul ref={list} id={lid} className={`dd-menu${pos.up ? ' up' : ''}`} role="listbox" style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight }}>
          {items.map((o, i) => (
            <li
              key={o.value + i} role="option" aria-selected={o.value === current}
              className={`${o.value === current ? 'sel' : ''}${i === hi ? ' hi' : ''}`}
              onPointerEnter={() => setHi(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o.value)}
            >
              <span>{o.label}</span>{o.value === current ? <Icon name="check" size={15} /> : null}
            </li>
          ))}
        </ul>,
        document.body
      ) : null}
    </div>
  );
}
