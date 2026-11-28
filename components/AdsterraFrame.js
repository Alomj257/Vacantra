'use client';
import { useEffect, useRef, useState } from 'react';

// Renders an Adsterra (or any) ad snippet inside an isolated iframe so its scripts
// (document.write, atOptions, invoke.js) work reliably. Scales down on narrow screens.
export default function AdsterraFrame({ code, width = 300, height = 250 }) {
  const wrap = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => { const w = wrap.current?.parentElement?.clientWidth || width; setScale(Math.min(1, w / width)); };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [width]);
  const doc = `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body>${code}</body></html>`;
  return (
    <div ref={wrap} className="ad-frame-wrap" style={{ width: width * scale, height: height * scale }}>
      <iframe title="Advertisement" srcDoc={doc} width={width} height={height} loading="lazy" scrolling="no"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
        style={{ transform: `scale(${scale})` }} />
    </div>
  );
}
