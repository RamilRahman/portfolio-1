'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Settings } from '@/lib/content';
import { ThemeToggle } from './ThemeControls';

export default function Header({ s }: { s: Pick<Settings, 'name' | 'nav' | 'whatsappUrl' | 'socials'> }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => { const y = scrollY; setHide(y > last && y > 120); last = y; };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const current = (href: string) => (path === href || path.startsWith(href + '/') ? 'page' : undefined);

  return (
    <>
      <header className={'hdr wrap' + (hide && !open ? ' hide' : '')}>
        <div className="in hdr-in">
          <Link className="logo" href="/" aria-label={`${s.name}, home`}>{s.name}</Link>
          <nav className="nav" aria-label="Main">
            {s.nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>)}
          </nav>
          <div className="hr">
            <ThemeToggle />
            <button type="button" className="ib burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
          </div>
        </div>
      </header>
      <div className={'menu' + (open ? ' open' : '')} id="menu">
        <nav aria-label="Mobile">
          {s.nav.map((n) => <Link key={n.href} className="ml" href={n.href} tabIndex={open ? 0 : -1}>{n.label}</Link>)}
        </nav>
        <div className="soc mono">
          <a href={s.whatsappUrl} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>WhatsApp</a>
          {s.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}>{s.label}</a>)}
        </div>
      </div>
    </>
  );
}
