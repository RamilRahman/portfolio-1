import type { Metadata } from 'next';
import { getSettings } from '@/lib/content';
import ContactForm from '@/components/ContactForm';
import Arrow from '@/components/Arrow';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with Ramil Rahman for full-time roles, freelance projects or collaboration.' };

export default function Contact() {
  const s = getSettings();
  return (
    <div className="page wrap"><div className="in">
      <span className="mono">Contact</span>
      <h1>Say hello.<br />Or hire me.</h1>
      <p className="lede">For full-time roles, freelance projects, or a development problem worth solving. A short note is enough.</p>
      <div className="contact-grid">
        <div>
          <p className="mono">Email</p>
          <p className="big-link"><a href={`mailto:${s.email}`}>{s.email}</a></p>
          <ul className="socs">
            <li><a href={s.whatsappUrl} target="_blank" rel="noopener"><span>WhatsApp</span><Arrow /></a></li>
            {s.socials.map((x) => <li key={x.label}><a href={x.href} target="_blank" rel="noopener"><span>{x.label}</span><span className="mono">{x.handle}</span></a></li>)}
          </ul>
          <div className="glass avail">
            <span className="mono"><span className="pulse" /> Availability</span>
            <h3>{s.availability}</h3>
            <p>{s.availabilityNote}</p>
            <span className="mono">Timezone {s.timezone}</span>
          </div>
        </div>
        <div className="glass formbox"><ContactForm /></div>
      </div>
    </div></div>
  );
}
