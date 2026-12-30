import type { Metadata } from 'next';
import './globals.css';
import './foundations.css';
import './home.css';
import './roll.css';
import './work.css';
import './pages.css';
import './aplomb.css';
import './schlepp.css';
import './umoja.css';
import './evoque.css';
import './puddle.css';
import './tiva.css';
import './raven.css';
import './voyyo.css';
import './show.css';
import { SiteHeader, SiteFooter } from '@/components/portfolio-shell';
import { content, founder } from '@/lib/site-content';
import { shareImage } from '@/lib/metadata';
import { carryScript } from '@/lib/carry-script';
import { MotionRoot } from '@/components/motion/motion-root';

const title = `${founder.name} — ${founder.role}`;
export const metadata: Metadata = {
  metadataBase: new URL(founder.siteUrl),
  title: { default: title, template: `%s — ${founder.name}` },
  description: content.description,
  // Only the public hosting build should be indexed.
  robots: { index: process.env.PORTFOLIO_PUBLIC_BUILD === 'true', follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  authors: [{ name: founder.name }],
  openGraph: { title, description: content.description, type: 'website', siteName: founder.name, locale: 'en_NG', images: [shareImage()] },
  twitter: { card: 'summary_large_image', title, description: content.description, images: [shareImage()] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><script dangerouslySetInnerHTML={{ __html: carryScript }} /></head><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader />{children}<SiteFooter /><MotionRoot /></body></html>;
}
