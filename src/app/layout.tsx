import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import './globals.css';
import { Header } from '@/components/header';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: 'A Columbia community coming together for pancreatic cancer awareness, advocacy, and action.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header siteName={site.name} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <Link href="/" className="chapter-name footer-brand">{site.name}</Link>
        </footer>
      </body>
    </html>
  );
}
