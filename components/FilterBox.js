'use client';
import { useState } from 'react';
import Icon from './Icon';

// Filter form: always open on desktop, collapsible on mobile so jobs show first.
export default function FilterBox({ children, activeCount = 0 }) {
  const [open, setOpen] = useState(false);
  return (
    <form className="card pad filters form" action="/jobs" role="search">
      <button type="button" className="filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span><Icon name="search" size={16} /> Filters{activeCount ? <b className="count">{activeCount}</b> : null}</span>
        <Icon name={open ? 'x' : 'plus'} size={16} />
      </button>
      <h3 className="filter-title">Filter jobs</h3>
      <div className={`filter-body${open ? ' open' : ''}`}>{children}</div>
    </form>
  );
}
