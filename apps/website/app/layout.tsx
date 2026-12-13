/*
 * Copyright 2025 BigRack.dev
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { Metadata } from 'next';
import { Inter, Libre_Baskerville, IBM_Plex_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
});

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-mono',
});

const spaceGrotesk = Space_Grotesk({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-logo',
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bigrack.dev';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'BigRack.dev - Intelligent MCP for Complex Project Development',
    template: '%s | BigRack.dev',
  },
  description:
    'Intelligent Model Context Protocol designed to revolutionize how developers use Claude Code and other AI assistants to create complex projects.',
  keywords: [
    'MCP',
    'Model Context Protocol',
    'AI development',
    'Claude Code',
    'Cursor',
    'task management',
    'project management',
    'AI assistant',
    'vector search',
    'context management',
    'kanban',
    'open source',
  ],
  authors: [{ name: 'BigRack.dev' }],
  creator: 'BigRack.dev',
  publisher: 'BigRack.dev',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'BigRack.dev',
    title: 'BigRack.dev - Intelligent MCP for Complex Project Development',
    description:
      'Intelligent Model Context Protocol designed to revolutionize how developers use Claude Code and other AI assistants to create complex projects.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'BigRack.dev Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BigRack.dev - Intelligent MCP for Complex Project Development',
    description:
      'Intelligent Model Context Protocol designed to revolutionize how developers use Claude Code and other AI assistants to create complex projects.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${libreBaskerville.variable} ${ibmPlexMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
