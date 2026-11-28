export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

export function escapeRegex(s = '') {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function escapeHtml(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDate(d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!d) return '';
  const date = new Date(d);
  if (isNaN(date)) return '';
  return date.toLocaleDateString('en-IN', opts);
}

export function timeAgo(d) {
  if (!d) return '';
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  const mo = Math.floor(days / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(mo / 12)}y ago`;
}

export function isExpired(job) {
  if (!job?.deadline) return false;
  const end = new Date(job.deadline);
  end.setHours(23, 59, 59, 999);
  return end.getTime() < Date.now();
}

export function daysLeft(deadline) {
  if (!deadline) return null;
  const end = new Date(deadline);
  end.setHours(23, 59, 59, 999);
  return Math.ceil((end.getTime() - Date.now()) / 86400000);
}

const CURRENCY_SYMBOL = { INR: '₹', USD: '$', EUR: '€', GBP: '£', AED: 'AED ', CAD: 'C$', AUD: 'A$' };

export function formatSalary(job) {
  if (job.salaryText) return job.salaryText;
  const { salaryMin, salaryMax, salaryCurrency = 'INR', salaryPeriod = 'year' } = job;
  if (!salaryMin && !salaryMax) return '';
  const sym = CURRENCY_SYMBOL[salaryCurrency] ?? `${salaryCurrency} `;
  const fmt = (n) =>
    n >= 10000000 && salaryCurrency === 'INR'
      ? `${+(n / 10000000).toFixed(2)}Cr`
      : n >= 100000 && salaryCurrency === 'INR'
      ? `${+(n / 100000).toFixed(2)}L`
      : n >= 1000
      ? `${+(n / 1000).toFixed(1).replace(/\.0$/, '')}k`
      : `${n}`;
  const range = salaryMin && salaryMax ? `${sym}${fmt(salaryMin)} – ${sym}${fmt(salaryMax)}` : `${sym}${fmt(salaryMin || salaryMax)}`;
  return `${range} / ${salaryPeriod}`;
}

export function readTime(text = '') {
  const words = String(text).trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
}

// Inline formatting on already-escaped text: **bold**, *italic*, [text](https://url)
function inline(escaped) {
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="nofollow noopener noreferrer">$1</a>'
    );
}

// Tiny, safe markdown-like renderer (everything is HTML-escaped first).
export function renderRich(text = '') {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let list = null; // 'ul' | 'ol'
  let para = [];

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${inline(escapeHtml(para.join(' ')))}</p>`);
      para = [];
    }
  };
  const closeList = () => {
    if (list) {
      out.push(`</${list}>`);
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushPara();
      closeList();
      continue;
    }
    let m;
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      flushPara();
      closeList();
      const level = Math.min(4, m[1].length + 1);
      out.push(`<h${level}>${inline(escapeHtml(m[2]))}</h${level}>`);
    } else if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) {
      flushPara();
      if (list !== 'ul') {
        closeList();
        out.push('<ul>');
        list = 'ul';
      }
      out.push(`<li>${inline(escapeHtml(m[1]))}</li>`);
    } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flushPara();
      if (list !== 'ol') {
        closeList();
        out.push('<ol>');
        list = 'ol';
      }
      out.push(`<li>${inline(escapeHtml(m[1]))}</li>`);
    } else {
      closeList();
      para.push(line.trim());
    }
  }
  flushPara();
  closeList();
  return out.join('\n');
}

export function stripText(text = '', max = 160) {
  const t = String(text).replace(/[#*_>\[\]\(\)`-]/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
}
