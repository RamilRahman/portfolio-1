import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { getProject, getProjects, host } from '@/lib/content';
import DeviceMockup from '@/components/DeviceMockup';
import Placeholder from '@/components/Placeholder';
import Arrow from '@/components/Arrow';

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary ?? `${p.title}, a ${p.category.toLowerCase()} website.`, alternates: { canonical: `/work/${p.slug}` } } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getProjects();
  const p = getProject(slug);
  if (!p) notFound();
  const next = all[(all.findIndex((x) => x.slug === slug) + 1) % all.length];
  const rows = [['Category', p.category], ['Location', p.location], ['Role', p.role], ['Year', p.year], ['Stack', p.stack?.join(', ')]].filter((r): r is [string, string] => Boolean(r[1]));
  return (
    <div className="page wrap"><div className="in">
      <Link className="lnk back" href="/work">← All projects</Link>
      <h1>{p.title}</h1>
      {p.summary && <p className="lede">{p.summary}</p>}
      <div className="cta-row" style={{ marginTop: 28 }}><a className="btn" href={p.url} target="_blank" rel="noopener">Visit {host(p.url)} <Arrow /></a></div>
      <div className="ph hero-ph">{p.desktopImage ? <DeviceMockup title={p.title} url={p.url} desktop={p.desktopImage} mobile={p.mobileImage} eager /> : <Placeholder title={p.title} url={p.url} />}</div>
      <div className="detail">
        <dl className="facts glass">{rows.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="prose"><Markdown>{p.body}</Markdown></div>
      </div>
      <Link className="next glass" href={`/work/${next.slug}`}><span className="mono">Next project</span><strong>{next.title}</strong><Arrow /></Link>
    </div></div>
  );
}
