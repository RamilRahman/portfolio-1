'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Home project track. On wide screens vertical scroll moves the cards sideways (sticky pin).
 * On phones, tablets and under reduced motion it is a plain swipeable row.
 */
export default function ProjectTrack({ count, children }: { count: number; children: React.ReactNode }) {
  const sec = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(1);

  useEffect(() => {
    const s = sec.current, t = track.current; if (!s || !t) return;
    const mq = matchMedia('(min-width: 980px) and (prefers-reduced-motion: no-preference)');
    let max = 0, raf = 0;
    const update = () => {
      raf = 0; if (!mq.matches) return;
      const room = s.offsetHeight - innerHeight;
      const p = room > 0 ? Math.min(1, Math.max(0, -s.getBoundingClientRect().top / room)) : 0;
      t.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setIdx(Math.min(count, Math.floor(p * count * 0.999) + 1));
    };
    const measure = () => {
      if (!mq.matches) { s.classList.remove('on'); s.style.height = ''; t.style.transform = ''; return; }
      s.classList.add('on'); t.style.transform = '';
      const last = t.lastElementChild as HTMLElement | null;
      const pad = parseFloat(getComputedStyle(t).paddingRight) || 0;
      max = last ? Math.max(0, last.offsetLeft + last.offsetWidth + pad - innerWidth) : 0;
      s.style.height = `${innerHeight + max}px`; update();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    measure();
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure);
    mq.addEventListener('change', measure);
    document.fonts?.ready.then(measure);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', measure); removeEventListener('load', measure); mq.removeEventListener('change', measure); };
  }, [count]);

  return (
    <div className="hs" ref={sec}>
      <div className="hs-pin">
        <div className="hs-track" ref={track}>{children}</div>
        <div className="hs-meta mono" aria-hidden="true">
          <span>{String(idx).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
          <span className="hs-bar"><span ref={bar} /></span>
          <span className="hs-hint">Scroll, the track moves sideways</span>
        </div>
      </div>
    </div>
  );
}
