import type { Link } from '../types';
import { Container } from './Container';

export function Header({ brand, links }: { brand: string; links: Link[] }) {
  return (
    <header className="border-b border-muted/20">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
        <a href="/" className="text-lg font-bold">
          {brand}
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-6 text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a className="hover:text-foreground" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
