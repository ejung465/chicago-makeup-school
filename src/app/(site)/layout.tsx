// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// DESIGN PREVIEW. Prepared for review by Chicago Makeup School only. No license is granted to copy,
// adapt, host or reuse this design or code. Ownership transfers only under a signed agreement.
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import '../../styles/global.css';
import '../../styles/components/Base.css';
import '../../styles/components/Wordmark.css';
import '../../styles/components/ShadeLadder.css';
import '../../styles/components/PreviewMark.css';
import '../../styles/components/Header.css';
import '../../styles/components/Footer.css';
import '../../styles/components/ActionBar.css';
import '../../styles/components/CallSheet.css';
import '../../styles/components/FacultyList.css';
import '../../styles/components/Stub.css';
import '../../styles/pages/home.css';
import '../../styles/pages/program.css';
import '../../styles/pages/enroll.css';
import '../../styles/pages/contact.css';
import '../../styles/pages/gallery.css';
import PreviewMark from '../../components/PreviewMark';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ActionBar from '../../components/ActionBar';
import LiveRefresh from '../../components/LiveRefresh';
import { getContent } from '../../lib/content';

export const metadata: Metadata = {
  title: { default: 'Chicago Makeup School (design preview)', template: '%s · Chicago Makeup School (design preview)' },
  description: 'Chicago Makeup School: a 12-week professional makeup artistry program in Chicago, taught by working artists.',
  robots: { index: false, follow: false, nocache: true, noarchive: true, nosnippet: true, noimageindex: true, googleBot: { index: false, follow: false } },
  authors: [{ name: 'JPX Software Development Co.' }],
  other: { copyright: '(c) 2026 JPX Software Development Co. Design preview, not for reuse.' },
  formatDetection: { telephone: false },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#16110f' };

export default async function SiteLayout({ children }: { children: ReactNode }) {
  for (const f of ['prata-latin-400-normal', 'newsreader-latin-standard-normal', 'schibsted-grotesk-latin-wght-normal'])
    preload(`/fonts/${f}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: '' });
  const { session } = await getContent();
  return (
    <html lang="en">
      <body>
        <a className="skip visually-hidden" href="#main">Skip to content</a>
        <PreviewMark />
        <Header season={session.season} sessionName={session.name} startLong={session.start.long} />
        <main id="main">{children}</main>
        <Footer />
        <ActionBar />
        <LiveRefresh />
      </body>
    </html>
  );
}
