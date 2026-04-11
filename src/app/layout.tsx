import React from 'react';
import type { Metadata, Viewport } from 'next';
import ErrorBoundary from '@/components/ErrorBoundary';
import '../styles/tailwind.css';
import '../styles/global3d.css';
import '../styles/animations.css';
import SmoothPageTransition from '@/components/VisualEnhancements/SmoothPageTransition';
import { PresentationProvider } from '@/components/Admin/PresentationMode';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: "CyberSafe-UZ — Scam va Phishing'dan Himoya",
  description:
    "CyberSafe-UZ O'zbekiston foydalanuvchilarini soxta qo'ng'iroqlar, phishing hujumlari va bank nomidan firibgarlikdan AI yordamida himoya qiladi.",
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className="antialiased">
        <ErrorBoundary>
          <PresentationProvider>
            <SmoothPageTransition>{children}</SmoothPageTransition>
          </PresentationProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
