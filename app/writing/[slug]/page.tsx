import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { getArticle, getArticles } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt, alternates: { canonical: `/writing/${a.slug}` } } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return (
    <div className="page wrap"><div className="in narrow">
      <Link className="lnk back" href="/writing">← All articles</Link>
      <span className="mono" style={{ display: 'block', marginTop: 40 }}>{a.category}{a.sample ? ' · Sample article' : ''}</span>
      <h1 className="art-h">{a.title}</h1>
      <p className="lede">{a.excerpt}</p>
      <div className="prose" style={{ marginTop: 40 }}><Markdown>{a.body}</Markdown></div>
    </div></div>
  );
}
