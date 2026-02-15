import type { Metadata } from 'next';

import clsx from 'clsx';

import { Providers } from './providers';

import { mainFont, headingFont } from '@/app/styles/fonts';
import '@/app/styles/globals.css';

import { siteConfig } from '@/shared/config';

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ru'>
      <head>
        <meta
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
          name='viewport'
        />
      </head>
      <body
        className={clsx(
          'min-h-dvh',
          'text-foreground bg-page antialiased',
          mainFont.variable,
          headingFont.variable,
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
