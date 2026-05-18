import type { Metadata, Viewport } from 'next';
import { Fraunces } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Propvidhi · The Property Protocol',
  description:
    'Building the infrastructure layer for Indian real estate. Confidential investor presentation.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Propvidhi · The Property Protocol',
    description: "The protocol layer for India's $5.8T real estate decade.",
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-protocol-black text-parchment-100 antialiased">
        <a
          href="#cold-open"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-vidhi-gold focus:text-protocol-black focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:tracking-eyebrow"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
