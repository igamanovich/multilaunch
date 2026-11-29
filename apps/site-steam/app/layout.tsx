import { resolveTheme, themeToStyle } from '@platform/theme-engine';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import config from '../site.config';
import './globals.css';

export const metadata: Metadata = {
  title: config.meta.title,
  description: config.meta.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={config.meta.language} style={themeToStyle(resolveTheme(config.theme))}>
      <body>{children}</body>
    </html>
  );
}
