import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { GameKeyCard } from './GameCatalog';

const game = { title: 'Star Drift', platform: 'Steam', price: '$9', region: 'EU', inStock: true };

describe('GameKeyCard', () => {
  it('offers to buy a game that is in stock', () => {
    const html = renderToStaticMarkup(<GameKeyCard {...game} />);

    expect(html).toContain('aria-label="Buy Star Drift"');
    expect(html).toContain('Region: EU');
  });

  it('has no buy link when sold out', () => {
    const html = renderToStaticMarkup(<GameKeyCard {...game} inStock={false} />);

    expect(html).toContain('Out of stock');
    expect(html).not.toContain('<a ');
  });
});
