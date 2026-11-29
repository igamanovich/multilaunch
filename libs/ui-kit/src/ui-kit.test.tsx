import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Pricing } from './compositions/Pricing';
import { ButtonLink } from './primitives/Button';

describe('ButtonLink', () => {
  it('keeps custom classes next to variant classes', () => {
    const html = renderToStaticMarkup(
      <ButtonLink href="/go" variant="secondary" className="w-full">
        Go
      </ButtonLink>,
    );

    expect(html).toContain('href="/go"');
    expect(html).toContain('text-foreground');
    expect(html).toContain('w-full');
  });
});

describe('Pricing', () => {
  it('renders every plan with its price and features', () => {
    const action = { label: 'Choose', href: '#' };
    const html = renderToStaticMarkup(
      <Pricing
        title="Pricing"
        plans={[
          { name: 'Free', price: '$0', features: ['One seat'], action },
          { name: 'Pro', price: '$9', period: 'month', features: ['Ten seats'], action },
        ]}
      />,
    );

    for (const value of ['Free', '$0', 'One seat', 'Pro', '$9', 'month', 'Ten seats']) {
      expect(html).toContain(value);
    }
  });
});
