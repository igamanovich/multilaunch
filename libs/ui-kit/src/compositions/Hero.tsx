import { Container } from '../layouts/Container';
import { ButtonLink } from '../primitives/Button';
import type { Link } from '../types';

export interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryAction: Link;
  secondaryAction?: Link;
}

export function Hero({ eyebrow, title, subtitle, primaryAction, secondaryAction }: HeroProps) {
  return (
    <section>
      <Container className="py-20 text-center">
        {eyebrow && <p className="mb-4 font-semibold text-accent">{eyebrow}</p>}
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted text-pretty">{subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={primaryAction.href}>{primaryAction.label}</ButtonLink>
          {secondaryAction && (
            <ButtonLink variant="secondary" href={secondaryAction.href}>
              {secondaryAction.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
