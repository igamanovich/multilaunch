import Link from 'next/link';
import type { ReactNode } from 'react';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/sites', label: 'Sites' },
  { href: '/templates', label: 'Templates' },
  { href: '/themes', label: 'Themes' },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav>
        {NAV_ITEMS.map(({ href, label }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </>
  );
}
