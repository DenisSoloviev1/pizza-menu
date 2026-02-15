import type { Metadata } from 'next';

import clsx from 'clsx';

import { Providers } from './providers';

import { mainFont, headingFont } from '@/app/styles/fonts';
import '@/app/styles/globals.css';

export const metadata: Metadata = {
  title: 'Pizza Menu',
  description:
    'Бесплатная и быстрая доставка за час в любое удобное для вас время',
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
          'text-foreground antialiased',
          mainFont.variable,
          headingFont.variable,
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
