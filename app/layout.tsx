import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { getSettings } from '@/lib/content';
import Ambient from '@/components/Ambient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import { GradeDock } from '@/components/ThemeControls';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/chrome.css';
import '@/styles/pages.css';

const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--f-d', display: 'swap', fallback: ['Times New Roman', 'serif'],
});
const sans = localFont({
  src: './fonts/instrument-sans-latin-wght-normal.woff2', weight: '400 700',
  variable: '--f-b', display: 'swap', fallback: ['system-ui', 'sans-serif'],
});
const mono = localFont({
  src: [
    { path: './fonts/dm-mono-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/dm-mono-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--f-m', display: 'swap', fallback: ['ui-monospace', 'Menlo', 'monospace'],
});

const site = getSettings();
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.title}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, url: site.url, title: `${site.name}, ${site.title}`, description: site.description },
};
export const viewport: Viewport = { themeColor: '#061014', viewportFit: 'cover' };

// Restores the saved theme and grade before first paint, so there is no flash of the wrong look.
const init = `try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('rr-theme'),g=localStorage.getItem('rr-grade');if(t)d.dataset.theme=t;if(g&&g!=='amber')d.dataset.grade=g}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Ambient />
        <Header s={site} />
        <main id="main">{children}</main>
        <Footer s={site} />
        <GradeDock />
        <RevealObserver />
      </body>
    </html>
  );
}
