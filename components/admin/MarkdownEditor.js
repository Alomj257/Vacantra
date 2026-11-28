'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { renderRich } from '@/lib/utils';

// ---- HTML (contentEditable) -> the site's markdown dialect ("#" renders h2, "##" h3, "###" h4) ----
const BLOCK = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'BLOCKQUOTE', 'LI']);

function inl(n, br = '\n') {
  if (n.nodeType === 3) return n.nodeValue.replace(/\u00a0/g, ' ');
  if (n.nodeType !== 1) return '';
  const t = n.tagName;
  if (t === 'BR') return br;
  const kids = [...n.childNodes].map((c) => inl(c, br)).join('');
  const wrap = (m) => {
    const core = kids.trim();
    if (!core) return kids;
    const lead = kids.match(/^\s*/)[0];
    const tail = kids.match(/\s*$/)[0];
    return `${lead}${m}${core}${m}${tail}`;
  };
  if (t === 'B' || t === 'STRONG') return wrap('**');
  if (t === 'I' || t === 'EM') return wrap('*');
  if (t === 'A') {
    const href = n.getAttribute('href') || '';
    return kids.trim() && href ? `[${kids.trim()}](${href})` : kids;
  }
  return kids;
}

const clean = (s) => s.replace(/[ \t\r\f\v]+/g, ' ').trim();

export function htmlToMd(root) {
  const out = [];
  let buf = '';
  const flush = () => { buf.split('\n').map(clean).filter(Boolean).forEach((p) => out.push(p)); buf = ''; };
  const walk = (node) => {
    for (const n of node.childNodes) {
      if (n.nodeType === 1 && BLOCK.has(n.tagName)) {
        flush();
        const t = n.tagName;
        if (/^H[1-4]$/.test(t)) {
          const txt = clean(inl(n, ' '));
          if (txt) out.push(`${'#'.repeat(Math.min(3, Math.max(1, Number(t[1]) - 1)))} ${txt}`);
        } else if (t === 'UL' || t === 'OL') {
          let i = 1;
          const items = [...n.querySelectorAll('li')].map((li) => clean(inl(li, ' '))).filter(Boolean).map((x) => (t === 'UL' ? `- ${x}` : `${i++}. ${x}`));
          if (items.length) out.push(items.join('\n'));
        } else if ([...n.childNodes].some((c) => c.nodeType === 1 && BLOCK.has(c.tagName))) {
          walk(n);
        } else {
          buf = inl(n);
          flush();
        }
      } else if (n.nodeType === 1 && n.tagName === 'BR') {
        flush();
      } else {
        buf += inl(n);
      }
    }
    flush();
  };
  walk(root);
  return out.join('\n\n');
}

const TOOLS = [
  ['bold', 'B', 'Bold', () => document.execCommand('bold')],
  ['italic', 'I', 'Italic', () => document.execCommand('italic')],
  ['h3', 'Heading', 'Heading', () => document.execCommand('formatBlock', false, 'h3')],
  ['h4', 'Sub', 'Subheading', () => document.execCommand('formatBlock', false, 'h4')],
  ['p', 'Text', 'Normal text', () => document.execCommand('formatBlock', false, 'p')],
  ['ul', '• List', 'Bullet list', () => document.execCommand('insertUnorderedList')],
  ['ol', '1. List', 'Numbered list', () => document.execCommand('insertOrderedList')],
  ['link', 'Link', 'Add link', () => {
    const url = window.prompt('Link address', 'https://');
    if (url && /^(https?:\/\/|mailto:|\/)/i.test(url.trim())) document.execCommand('createLink', false, url.trim());
  }],
  ['unlink', 'Unlink', 'Remove link', () => document.execCommand('unlink')],
  ['clear', 'Clear', 'Clear formatting', () => { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, 'p'); }],
  ['undo', 'Undo', 'Undo', () => document.execCommand('undo')],
  ['redo', 'Redo', 'Redo', () => document.execCommand('redo')],
];

export default function MarkdownEditor({ label, value, onChange, rows = 14, hint }) {
  const [source, setSource] = useState(false);
  const ref = useRef(null);
  const val = value ?? '';

  // keep the visual editor in step with the value (initial load, AI import, switching back from source)
  useEffect(() => {
    const el = ref.current;
    if (!el || source) return;
    if (htmlToMd(el) !== val) el.innerHTML = renderRich(val);
  }, [val, source]);

  const emit = useCallback(() => { if (ref.current) onChange(htmlToMd(ref.current)); }, [onChange]);
  const run = (fn) => (e) => { e.preventDefault(); ref.current?.focus(); try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch {} fn(); emit(); };

  return (
    <div className="full">
      <label>{label}</label>
      <div className="rte">
        <div className="rte-bar" role="toolbar" aria-label="Formatting">
          {!source ? TOOLS.map(([k, txt, title, fn]) => (
            <button key={k} type="button" className={`rte-b rte-${k}`} title={title} aria-label={title} onMouseDown={run(fn)}>{txt}</button>
          )) : <span className="rte-note">Editing raw markdown</span>}
          <button type="button" className={`rte-b rte-src${source ? ' on' : ''}`} onClick={() => setSource((v) => !v)}>{source ? 'Visual editor' : 'Source'}</button>
        </div>
        {source ? (
          <textarea className="rte-src-area" rows={rows} value={val} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <div
            ref={ref} className="rte-area prose" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={label}
            style={{ minHeight: Math.max(160, rows * 20) }} data-ph="Start writing…"
            onInput={emit} onBlur={emit}
            onPaste={(e) => { e.preventDefault(); const t = e.clipboardData.getData('text/plain'); document.execCommand('insertText', false, t); }}
          />
        )}
      </div>
      <div className="hint">{hint || 'Use the toolbar to format. Headings, bullet lists, bold and links are saved and shown on the website exactly as you see them.'}</div>
    </div>
  );
}
