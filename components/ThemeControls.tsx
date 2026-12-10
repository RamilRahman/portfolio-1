'use client';
import { useEffect, useState } from 'react';
import { grades } from '@/lib/site';

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } };

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : !matchMedia('(prefers-color-scheme: light)').matches;
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next; write('rr-theme', next);
  };
  return (
    <button type="button" className="ib" onClick={toggle} aria-label="Toggle light and dark theme">
      <svg className="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z" /></svg>
      <svg className="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}

export function GradeDock() {
  const [grade, setGrade] = useState<string>('amber');
  useEffect(() => { const g = read('rr-grade'); if (g) setGrade(g); }, []);
  const pick = (id: string) => {
    setGrade(id); write('rr-grade', id);
    if (id === 'amber') delete document.documentElement.dataset.grade; else document.documentElement.dataset.grade = id;
  };
  return (
    <div className="dock" role="group" aria-label="Design controls">
      <span className="mono">Grade</span>
      <div className="gr">
        {grades.map((g) => (
          <button key={g.id} type="button" aria-pressed={grade === g.id} aria-label={`Grade: ${g.label}`} title={g.label} style={{ ['--c' as string]: g.color }} onClick={() => pick(g.id)} />
        ))}
      </div>
    </div>
  );
}
