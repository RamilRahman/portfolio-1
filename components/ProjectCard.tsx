import Link from 'next/link';
import type { Project } from '@/lib/content';
import DeviceMockup from './DeviceMockup';
import Placeholder from './Placeholder';

type P = Omit<Project, 'body'>;

export default function ProjectCard({ p, eager, reveal }: { p: P; eager?: boolean; reveal?: boolean }) {
  return (
    <article className="gc" data-reveal={reveal ? '' : undefined}>
      <Link href={`/work/${p.slug}`} className="gc-link" aria-label={`${p.title}, view project`}>
        <div className="ph">
          {p.desktopImage ? <DeviceMockup title={p.title} url={p.url} desktop={p.desktopImage} mobile={p.mobileImage} eager={eager} /> : <Placeholder title={p.title} url={p.url} />}
          <span className="tag">{p.category}</span>
        </div>
        <div className="gm">
          <h3>{p.title}</h3>
          <span className="mono">{[p.location, p.year].filter(Boolean).join(' · ') || p.category}</span>
          {p.summary && <p>{p.summary}</p>}
        </div>
      </Link>
    </article>
  );
}
