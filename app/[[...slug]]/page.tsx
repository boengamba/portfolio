import { notFound } from 'next/navigation';
import data from '../../site.json';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

type Page = { title: string; intro: string; body: string };
type Props = { params: Promise<{ slug?: string[] }> };
const pages: Record<string, Page> = data.pages;

export function generateStaticParams() {
  return Object.keys(pages).map(route => ({ slug: route ? route.split('/') : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = slug?.join('/') ?? '';
  const page = pages[key];
  return page ? { title: key ? page.title : data.label, description: page.intro } : {};
}

function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part;
  });
}

export default async function Route({ params }: Props) {
  const { slug } = await params;
  const route = slug?.join('/') ?? '';
  const page = Object.hasOwn(pages, route) ? pages[route] : undefined;
  if (!page) notFound();
  return (
    <article className={route ? 'document' : 'document home'}>
      <header className="page-header">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </header>
      <div className="body space-y-4">
        {page.body.split('\n').filter(line => line.trim()).map((line, index) => {
          if (line.startsWith('## ')) return <h2 key={index}>{inline(line.slice(3))}</h2>;
          const image = /^!\[([^\]]+)\]\(([^)]+)\)$/.exec(line);
          if (image) return <img key={index} src={image[2]} alt={image[1]} width={3205} height={2404} />;
          return <p key={index}>{inline(line)}</p>;
        })}
      </div>
    </article>
  );
}
