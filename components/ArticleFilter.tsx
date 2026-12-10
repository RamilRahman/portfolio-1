'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Article } from '@/lib/content';

type A = Omit<Article, 'body'>;

export default function ArticleFilter({ articles }: { articles: A[] }) {
  const cats = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? articles : articles.filter((a) => a.category === cat);
  return (
    <div>
      <div className="bar">
        {cats.length > 2 && (
          <div className="chipbar" role="group" aria-label="Filter articles by category">
            {cats.map((c) => <button key={c} type="button" className="fchip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
        )}
        <span className="mono" aria-live="polite">{list.length} {list.length === 1 ? 'article' : 'articles'}{cat === 'All' ? '' : ` · ${cat}`}</span>
      </div>
      {list.length === 0 && <p className="empty mono">No articles in this category yet.</p>}
      <div className="wl">
        {list.map((a) => (
          <Link key={a.slug} className="wa" href={`/writing/${a.slug}`}>
            <span className="mono">{a.category}{a.sample ? ' · Sample' : ''}</span><h3>{a.title}</h3><p>{a.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
