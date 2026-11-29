import { clsx } from 'clsx';
import { Container } from '../layouts/Container';
import { ButtonLink } from '../primitives/Button';
import { Card } from '../primitives/Card';
import type { Link } from '../types';

export interface Plan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  action: Link;
  highlighted?: boolean;
}

export function Pricing({ title, plans }: { title: string; plans: Plan[] }) {
  return (
    <section id="pricing">
      <Container className="py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
        <ul className="grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
          {plans.map((plan) => (
            <li key={plan.name}>
              <Card className={clsx('flex h-full flex-col', plan.highlighted && 'border-2 border-primary!')}>
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-3">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted"> / {plan.period}</span>}
                </p>
                <ul className="mt-4 mb-6 grow space-y-2 text-muted">
                  {plan.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>
                <ButtonLink
                  href={plan.action.href}
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                >
                  {plan.action.label}
                </ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
