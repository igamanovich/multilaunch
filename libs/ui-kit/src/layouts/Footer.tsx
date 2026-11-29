import { Container } from './Container';

export function Footer({ brand, domain }: { brand: string; domain: string }) {
  return (
    <footer className="border-t border-muted/20">
      <Container className="py-8 text-sm text-muted">
        {brand} · {domain}
      </Container>
    </footer>
  );
}
