'use client';
import { useEffect, useRef } from 'react';

/** Aurora blobs that drift slowly, plus a light that follows the pointer. Static under reduced motion. */
export default function Ambient() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const blobs = Array.from(el.querySelectorAll<HTMLElement>('i'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = innerWidth, h = innerHeight;
    const sizes = [0.7, 0.6, 0.65, 0.35];
    const size = () => { w = innerWidth; h = innerHeight; blobs.forEach((b, i) => { const s = Math.max(w, h) * sizes[i]; b.style.width = b.style.height = s + 'px'; }); };
    size();
    const pointer = { x: w * 0.5, y: h * 0.4, tx: w * 0.5, ty: h * 0.4 };
    const onMove = (e: PointerEvent) => { pointer.tx = e.clientX; pointer.ty = e.clientY; };
    const place = (t: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
      const base = [[0.1, 0.05], [0.8, 0.15], [0.45, 0.85]];
      blobs.forEach((b, i) => {
        const s = parseFloat(b.style.width);
        if (i < 3) {
          const dx = Math.sin(t / 9000 + i * 2) * w * 0.06, dy = Math.cos(t / 11000 + i) * h * 0.06;
          b.style.transform = `translate(${base[i][0] * w - s / 2 + dx}px, ${base[i][1] * h - s / 2 + dy}px)`;
        } else {
          b.style.transform = `translate(${pointer.x - s / 2}px, ${pointer.y - s / 2}px)`;
        }
      });
    };
    let raf = 0;
    const loop = (t: number) => { place(t); raf = requestAnimationFrame(loop); };
    if (reduce) place(0); else { raf = requestAnimationFrame(loop); addEventListener('pointermove', onMove, { passive: true }); }
    addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); removeEventListener('resize', size); };
  }, []);

  return (
    <>
      <div className="amb" ref={root} aria-hidden="true"><i /><i /><i /><i className="cl" /></div>
      <div className="grade" aria-hidden="true" />
    </>
  );
}
