'use client';
import { useEffect, useRef } from 'react';

// Auto-advancing, snap-scrolling slider. Pauses on hover, focus and touch; loops back to the start at the end.
// People can still swipe or scroll it by hand. No arrows.
export default function StorySlider({ children, interval = 4500 }) {
  const ref = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const tick = () => {
      if (paused.current || document.hidden) return;
      if (el.scrollWidth - el.clientWidth < 8) return; // everything fits, nothing to slide
      const card = el.querySelector('.story');
      const step = (card ? card.getBoundingClientRect().width : el.clientWidth * 0.8) + 16;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: 'smooth' });
    };
    const id = setInterval(tick, interval);

    const stop = () => { paused.current = true; };
    const go = () => { paused.current = false; };
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', go);
    el.addEventListener('focusin', stop);
    el.addEventListener('focusout', go);
    el.addEventListener('touchstart', stop, { passive: true });
    el.addEventListener('touchend', () => setTimeout(go, 3000), { passive: true });
    return () => {
      clearInterval(id);
      el.removeEventListener('mouseenter', stop);
      el.removeEventListener('mouseleave', go);
      el.removeEventListener('focusin', stop);
      el.removeEventListener('focusout', go);
      el.removeEventListener('touchstart', stop);
    };
  }, [interval]);

  return <div className="story-slider"><div className="story-grid" ref={ref} tabIndex={0} aria-label="Success stories" role="region">{children}</div></div>;
}
