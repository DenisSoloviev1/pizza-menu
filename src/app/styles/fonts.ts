import { Roboto, Alegreya } from 'next/font/google';

export const mainFont = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  weight: 'variable',
  display: 'swap',
  preload: true,
});

export const headingFont = Alegreya({
  subsets: ['latin'],
  variable: '--font-alegreya',
  weight: 'variable',
  display: 'swap',
  preload: true,
});
