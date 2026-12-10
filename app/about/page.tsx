import type { Metadata } from 'next';
import Link from 'next/link';
import { formatMonth, getExperience, getSettings } from '@/lib/content';
import Arrow from '@/components/Arrow';

export const metadata: Metadata = { title: 'About', description: 'Ramil Rahman is a web developer from Kerala, India, working across front-end, CMS, integrations and performance.' };

const skills: { g: string; items: { n: string; k: 'core' | 'used' | 'planned' }[] }[] = [
  { g: 'Front-end', items: [{ n: 'HTML5', k: 'core' }, { n: 'CSS3', k: 'core' }, { n: 'JavaScript', k: 'core' }, { n: 'Responsive development', k: 'core' }, { n: 'GSAP · ScrollTrigger', k: 'used' }] },
  { g: 'Frameworks', items: [{ n: 'Next.js', k: 'planned' }, { n: 'React', k: 'planned' }, { n: 'TypeScript', k: 'planned' }] },
  { g: 'CMS and websites', items: [{ n: 'WordPress', k: 'core' }, { n: 'Elementor Pro', k: 'core' }, { n: 'WPBakery', k: 'used' }, { n: 'ACF Pro', k: 'core' }, { n: 'WooCommerce', k: 'used' }, { n: 'Custom post types', k: 'core' }, { n: 'PHP', k: 'used' }, { n: 'MySQL', k: 'used' }] },
  { g: 'Integrations', items: [{ n: 'Form workflows', k: 'core' }, { n: 'APIs · third-party', k: 'used' }, { n: 'Custom WP functionality', k: 'used' }, { n: 'Technical SEO · schema', k: 'core' }, { n: 'Redirects', k: 'used' }, { n: 'Performance', k: 'core' }, { n: 'GA4', k: 'used' }, { n: 'GTM', k: 'used' }] },
  { g: 'Infrastructure', items: [{ n: 'GitHub', k: 'used' }, { n: 'Hostinger', k: 'used' }, { n: 'GoDaddy', k: 'used' }, { n: 'cPanel', k: 'used' }, { n: 'DNS · SSL', k: 'used' }, { n: 'Migration · backup', k: 'used' }] },
  { g: 'AI tools', items: [{ n: 'Claude', k: 'used' }, { n: 'Codex', k: 'used' }, { n: 'WordPress AI', k: 'used' }, { n: 'Novamira', k: 'used' }, { n: 'Elementor MCP', k: 'used' }, { n: 'Angie', k: 'used' }] },
];
const practice = [
  'Building healthcare and medical websites from Figma designs into functional WordPress implementations.',
  'Developing custom page structures with Elementor Pro, ACF Pro, HTML, CSS and JavaScript.',
  'Creating dynamic doctor directories using custom post types and custom fields.',
  'Connecting website forms to an in-house Patient Enquiry Management System (PEMS).',
  'Handling third-party integrations, external widgets and custom scripts.',
  'Implementing technical SEO improvements, schema markup and redirects.',
  'Working on website performance and Core Web Vitals improvements.',
  'Using AI-assisted tools for repetitive implementation work while keeping control of the final output.',
];

export default function About() {
  const s = getSettings();
  const roles = getExperience();
  return (
    <div className="page wrap"><div className="in">
      <div className="about-top">
        <div>
          <span className="mono">About</span>
          <h1>Web developer,<br />working across<br />the stack.</h1>
          <div className="prose lead">
            <p>I&apos;m Ramil Rahman, a web developer from Kerala, India, with {s.experienceYears} years of professional experience building and maintaining websites and digital experiences, and I&apos;m positioning my work as Full-Stack Developer / Web Engineer.</p>
            <p>WordPress is an important part of my experience, but it is one area of what I do: front-end builds, dynamic and CMS-driven sites, custom functionality, structured content, integrations, and the performance and SEO work that keeps a site reliable.</p>
            <p>I&apos;m now building this portfolio with Next.js, React and TypeScript as the next step in that direction.</p>
          </div>
          <div className="cta-row"><a className="btn" href={s.cvFile} target="_blank" rel="noopener">Download CV</a></div>
        </div>
        <figure className="portrait"><img src={s.portrait} width={720} height={900} alt={`Portrait of ${s.name}`} /></figure>
      </div>

      <section className="sec">
        <span className="mono">Development philosophy</span>
        <ul className="phil">
          <li>Design quality before extra features.</li>
          <li>Content structured for the people who edit it.</li>
          <li>AI speeds the work up. I own the output.</li>
        </ul>
      </section>

      <section className="sec">
        <span className="mono">In practice</span>
        <h2 className="h2" data-reveal>What the work actually involves</h2>
        <ul className="practice">{practice.map((x) => <li key={x} data-reveal>{x}</li>)}</ul>
      </section>

      <section className="sec">
        <span className="mono">Experience</span>
        <h2 className="h2" data-reveal>Roles</h2>
        <ol className="roles">
          {roles.map((r) => (
            <li key={r.slug} data-reveal>
              <span className="mono">{formatMonth(r.start)} – {r.end ? formatMonth(r.end) : 'Present'}</span>
              <div>
                <h3>{r.company}</h3>
                {r.body && <p>{r.body}</p>}
                <span className="mono">{r.position} · {r.type}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec">
        <span className="mono">Capabilities</span>
        <h2 className="h2" data-reveal>Skills, grouped</h2>
        <p className="legend mono"><b>Bold</b> core, in daily use · Plain used · <span className="dashed">Dashed</span> planned or intended</p>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.g}><h3 className="mono">{g.g}</h3><ul className="chips">{g.items.map((i) => <li key={i.n} className={i.k}>{i.n}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <span className="mono">Education</span>
        <h2 className="h2" data-reveal>B.Tech in Computer Science and Engineering</h2>
        <p className="lede">College of Engineering Cherthala · APJ Abdul Kalam Technological University (KTU) · 2020 – 2024</p>
      </section>

      <section className="sec cta">
        <h2 className="h2" data-reveal>Want the short version?</h2>
        <div className="cta-row"><a className="btn" href={s.cvFile} target="_blank" rel="noopener">Download CV</a><Link className="btn ghost" href="/contact">Get in touch <Arrow /></Link></div>
      </section>
    </div></div>
  );
}
