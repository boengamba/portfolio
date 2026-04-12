import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import data from '../site.json';
import './style.css';

export const metadata: Metadata = {
  title: { default: data.label, template: '%s · ' + data.label },
  description: data.pages[''].intro,
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="masthead">
          <a className="brand" href="/"><span aria-hidden="true">{data.mark}</span>{data.label}</a>
          <nav aria-label="Main navigation">
            {data.nav.map(([title, href]) => <a key={href} href={href}>{title}</a>)}
          </nav>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>{data.footer}</footer>
      </body>
    </html>
  );
}
