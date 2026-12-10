import Link from 'next/link';
import type { Settings } from '@/lib/content';

export default function Footer({ s }: { s: Settings }) {
  return (
    <footer className="ft wrap">
      <div className="in ft-in">
        <div>
          <Link className="logo" href="/" aria-label={`${s.name}, home`}>{s.name}</Link>
          <p style={{ color: 'var(--mute)', marginTop: 10, maxWidth: '30ch' }}>{s.title}, {s.location}.</p>
        </div>
        <div>
          <span className="mono">Pages</span>
          <ul>{s.nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <span className="mono">Elsewhere</span>
          <ul>
            <li><a href={s.whatsappUrl} target="_blank" rel="noopener">WhatsApp</a></li>
            {s.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <span className="mono">Site</span>
          <ul>
            <li><a href={s.cvFile} target="_blank" rel="noopener">CV</a></li>
            <li><span className="mono">© {new Date().getFullYear()}</span></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
