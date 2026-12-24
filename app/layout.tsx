import type { Metadata, Viewport } from 'next'
import {
  Bricolage_Grotesque,
  Schibsted_Grotesk,
  Caveat,
  Spline_Sans_Mono,
} from 'next/font/google'
import { SwRegister } from './sw-register'
import { AiCompanion } from '@/components/ai-companion'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-spline-mono',
  display: 'swap',
})

const SITE_TITLE = 'Joseph Alan B. Vergara — Embedded Systems & Edge AI Engineer'
const SITE_DESCRIPTION =
  'Portfolio of Joseph Alan B. Vergara, a fourth-year BS Computer Applications (Embedded Systems) student at MSU-IIT building full-stack apps, applied AI/ML, firmware, and IoT systems. Seeking a 700-hour OJT placement.'

const THEME_INIT = `(function(){try{var t=localStorage.getItem('theme');var d=t==='light'||t==='dark'?t:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var e=document.documentElement;e.classList.remove('light','dark');e.classList.add(d);}catch(e){}})();`

export const metadata: Metadata = {
  manifest: '/manifest.webmanifest',
  metadataBase: new URL('https://joalvergs.tech'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: 'https://joalvergs.tech' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://joalvergs.tech',
    siteName: 'Joseph Vergara — Field Notes',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Joseph Alan B. Vergara — Embedded Systems & Edge AI Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  keywords: [
    'embedded systems',
    'full-stack developer',
    'edge AI',
    'IoT',
    'ESP32',
    'microcontroller',
    'React',
    'Next.js',
    'Joseph Vergara',
    'OJT internship',
    'software-hardware integration',
  ],
  authors: [{ name: 'Joseph Vergara' }],
  icons: {
    icon: [
      { url: '/icon.svg?v=5', type: 'image/svg+xml', sizes: 'any' },
      { url: '/icon-dark-32x32.png?v=5', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-light-32x32.png?v=5', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: light)' },
    ],
    apple: '/apple-icon.png?v=5',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4efe2' },
    { media: '(prefers-color-scheme: dark)', color: '#100e0b' },
  ],
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${bricolage.variable} ${schibsted.variable} ${caveat.variable} ${splineMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {children}
        <AiCompanion />
        <SwRegister />
        <script defer src="https://pulse.joalvergs.tech/p.js" data-site="root" />
      </body>
    </html>
  )
}
