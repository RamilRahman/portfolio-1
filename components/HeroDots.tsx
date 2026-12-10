'use client';
import { useEffect, useRef } from 'react';

/** Dot grid for the Home hero only. Dots swell and drift away from the pointer. Static under reduced motion. */
export default function HeroDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const box = cv.parentElement as HTMLElement; const ctx = cv.getContext('2d'); if (!ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gap = 30, reach = 150;
    let w = 0, h = 0, rgb = '255,178,62', raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const readColor = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      const m = /^#([0-9a-f]{6})$/i.exec(v);
      if (m) { const n = parseInt(m[1], 16); rgb = `${n >> 16},${(n >> 8) & 255},${n & 255}`; }
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2); w = box.clientWidth; h = box.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.14; mouse.y += (mouse.ty - mouse.y) * 0.14;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        let x = i * gap, y = j * gap;
        const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
        const k = d < reach ? 1 - d / reach : 0;
        if (k > 0) { x += (dx / (d || 1)) * k * 10; y += (dy / (d || 1)) * k * 10; }
        ctx.fillStyle = `rgba(${rgb},${0.3 + k * 0.65})`;
        ctx.beginPath(); ctx.arc(x, y, 1 + k * 2.2, 0, 6.2832); ctx.fill();
      }
    };
    const loop = () => { if (visible && !document.hidden) draw(); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const r = box.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top; };

    readColor(); size(); draw();
    const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(box);
    const mo = new MutationObserver(() => { readColor(); if (reduce) draw(); }); mo.observe(document.documentElement, { attributes: true });
    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(box);
      addEventListener('pointermove', move, { passive: true }); raf = requestAnimationFrame(loop);
    }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io?.disconnect(); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="dots" aria-hidden="true" />;
}
