import type { Metadata } from 'next';
import { getProjects } from '@/lib/content';
import ProjectFilter from '@/components/ProjectFilter';

export const metadata: Metadata = { title: 'Work', description: 'Selected websites built by Ramil Rahman.' };

export default function Work() {
  const projects = getProjects().map(({ body: _body, ...p }) => p);
  return (
    <div className="page wrap"><div className="in">
      <span className="mono">Work</span>
      <h1>Selected<br />projects.</h1>
      <p className="lede">{projects.length} live websites. More case study detail is added over time.</p>
      <div style={{ marginTop: 40 }}><ProjectFilter projects={projects} /></div>
    </div></div>
  );
}
