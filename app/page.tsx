import Link from 'next/link';
import { getArticles, getProjects, getSettings } from '@/lib/content';
import ProjectCard from '@/components/ProjectCard';
import Arrow from '@/components/Arrow';
import HeroDots from '@/components/HeroDots';
import ProjectTrack from '@/components/ProjectTrack';

const capabilities = [
  { t: 'Front-end', h: 'Responsive interfaces, built by hand', p: 'HTML5, CSS3 and JavaScript, with GSAP and ScrollTrigger for motion that earns its place.', chips: [] as string[] },
  { t: 'CMS and content', h: 'Structured, editable content', p: 'Custom post types and fields so editors manage content without touching layout.', chips: ['WordPress', 'Elementor Pro', 'WPBakery', 'ACF Pro', 'WooCommerce'] },
  { t: 'Integrations', h: 'Forms, APIs, workflows', p: 'Website forms connected to an in-house Patient Enquiry Management System, plus third-party widgets and custom scripts.', chips: [] },
  { t: 'Performance and SEO', h: 'Measured, then fixed', p: '', chips: ['Core Web Vitals', 'Schema markup', 'Redirects', 'GA4', 'GTM'] },
  { t: 'AI-assisted', h: 'Faster repetition, same control', p: '', chips: ['Claude', 'Codex', 'Elementor MCP', 'WordPress AI', 'Novamira', 'Angie'] },
  { t: 'Workflow and hosting', h: 'Shipping it', p: '', chips: ['GitHub', 'Hostinger', 'GoDaddy', 'cPanel'] },
];
const steps = [
  { n: '01', t: 'Design to code', p: 'Figma designs become responsive, working pages with custom structures in Elementor Pro, HTML, CSS and JavaScript.' },
  { n: '02', t: 'Structure the content', p: 'Custom post types and ACF fields, for example a doctor directory, so content is managed in one place.' },
  { n: '03', t: 'Connect the system', p: 'Forms, APIs and third-party scripts joined to the business workflow behind the site.' },
  { n: '04', t: 'Tune and ship', p: 'Technical SEO, schema, redirects and Core Web Vitals work before and after launch.' },
];

export default function Home() {
  const s = getSettings();
  const featured = getProjects().filter((p) => p.featured).map(({ body: _body, ...p }) => p);
  const articles = getArticles().slice(0, 3);
  return (
    <div className="page wrap">
      <div className="in">
        <section className="hero" aria-labelledby="h1">
          <HeroDots />
          <div className="hero-main">
            <span className="chip"><span className="pulse" />{s.location}</span>
            <h1 id="h1" aria-label="I build for the web.">I build<br />for the <em>web.</em></h1>
            <p className="lede">{s.heroIntro}</p>
            <div className="cta-row">
              <Link className="btn" href="/work">View work <Arrow /></Link>
              <a className="btn ghost" href={s.cvFile} target="_blank" rel="noopener">Download CV</a>
            </div>
          </div>
          <dl className="facts glass">
            <div><dt className="mono">Role</dt><dd>Full-Stack Developer<br />Web Engineer · {s.experienceYears} years experience</dd></div>
            <div><dt className="mono">Now</dt><dd>Web Developer, Designsuite.ai<br /><span className="mono">Full-time · Aug 2025 – Present</span></dd></div>
            <div><dt className="mono">Also</dt><dd>Freelance Web Developer, Digital Storiez<br /><span className="mono">Jun 2024 – Present</span></dd></div>
            <div><dt className="mono">Status</dt><dd>{s.availability}</dd></div>
          </dl>
        </section>

        <section className="sec">
          <span className="mono">Introduction</span>
          <h2 className="h2" data-reveal>Interfaces, engineering, and the practical parts between them.</h2>
          <div className="cols3">
            <p data-reveal>I build modern digital experiences that combine thoughtful interfaces, functional engineering and practical technology.</p>
            <p data-reveal>From Figma designs to working, CMS-driven websites: custom page structures, structured content and reusable components.</p>
            <p data-reveal>Forms wired into business workflows, third-party integrations, technical SEO and performance work. AI-assisted tools speed up repetitive tasks, and I keep control of what ships.</p>
          </div>
        </section>

        <section className="sec sec-track" aria-labelledby="proj-h">
          <div className="sec-h wrap-in"><div><span className="mono">Selected work</span><h2 className="h2" id="proj-h">Projects</h2></div><Link className="lnk" href="/work">All projects <Arrow /></Link></div>
          <ProjectTrack count={featured.length}>{featured.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i === 0} />)}</ProjectTrack>
        </section>

        <section className="sec">
          <span className="mono">Capabilities</span>
          <h2 className="h2" data-reveal>What I work across</h2>
          <div className="caps">
            {capabilities.map((c) => (
              <article key={c.t} className="cap glass" data-reveal>
                <span className="mono">{c.t}</span>
                <h3>{c.h}</h3>
                {c.p && <p>{c.p}</p>}
                {c.chips.length > 0 && <ul className="chips">{c.chips.map((x) => <li key={x}>{x}</li>)}</ul>}
              </article>
            ))}
          </div>
        </section>

        <section className="sec">
          <span className="mono">Development approach</span>
          <h2 className="h2" data-reveal>How the work gets done</h2>
          <ol className="steps">{steps.map((x) => <li key={x.n} data-reveal><span className="mono">{x.n}</span><h3>{x.t}</h3><p>{x.p}</p></li>)}</ol>
        </section>

        {articles.length > 0 && (
          <section className="sec">
            <div className="sec-h"><div><span className="mono">Writing</span><h2 className="h2" data-reveal>From the journal</h2></div><Link className="lnk" href="/writing">All articles <Arrow /></Link></div>
            <div className="wl">
              {articles.map((a) => (
                <Link key={a.slug} className="wa" data-reveal href={`/writing/${a.slug}`}>
                  <span className="mono">{a.category}{a.sample ? ' · Sample' : ''}</span><h3>{a.title}</h3><p>{a.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="sec cta">
          <h2 className="h2 big">Let&apos;s build<br />something <em>useful.</em></h2>
          <div className="cta-row">
            <Link className="btn" href="/contact">Start a conversation <Arrow /></Link>
            <a className="btn ghost" href={s.cvFile} target="_blank" rel="noopener">Download CV</a>
          </div>
        </section>
      </div>
    </div>
  );
}
