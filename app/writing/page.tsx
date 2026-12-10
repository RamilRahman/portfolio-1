import type { Metadata } from 'next';
import { getArticles } from '@/lib/content';
import ArticleFilter from '@/components/ArticleFilter';

export const metadata: Metadata = { title: 'Writing', description: 'Notes and articles by Ramil Rahman.' };

export default function Writing() {
  const articles = getArticles().map(({ body: _body, ...x }) => x);
  return (
    <div className="page wrap"><div className="in">
      <span className="mono">Writing</span>
      <h1>Notes from<br />the build.</h1>
      <p className="lede">Articles on web development, content structure and performance. More are added over time.</p>
      <div style={{ marginTop: 40 }}><ArticleFilter articles={articles} /></div>
    </div></div>
  );
}
