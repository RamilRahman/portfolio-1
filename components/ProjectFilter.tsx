'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '@/lib/content';
import ProjectCard from './ProjectCard';
import Arrow from './Arrow';

type P = Omit<Project, 'body'>;

/** Category filter plus Grid / Index views for the Work page. */
export default function ProjectFilter({ projects }: { projects: P[] }) {
  const cats = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [cat, setCat] = useState('All');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const list = cat === 'All' ? projects : projects.filter((p) => p.category === cat);

  return (
    <div>
      <div className="bar">
        <div className="chipbar" role="group" aria-label="Filter projects by category">
          {cats.map((c) => <button key={c} type="button" className="fchip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="vsw" role="group" aria-label="View">
          <button type="button" className="fchip" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</button>
          <button type="button" className="fchip" aria-pressed={view === 'index'} onClick={() => setView('index')}>Index</button>
        </div>
        <span className="mono" aria-live="polite">{list.length} {list.length === 1 ? 'project' : 'projects'}{cat === 'All' ? '' : ` · ${cat}`}</span>
      </div>
      {list.length === 0 && <p className="empty mono">No projects in this category yet.</p>}
      {view === 'grid' ? (
        <div className="gw">{list.map((p, i) => <ProjectCard key={p.slug} p={p} eager={i < 2} />)}</div>
      ) : (
        <ol className="idx">
          {list.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <strong>{p.title}</strong>
                <span className="mono">{p.category}</span>
                <span className="mono idx-loc">{p.location ?? ''}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
