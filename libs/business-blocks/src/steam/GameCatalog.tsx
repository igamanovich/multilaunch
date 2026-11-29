import { ButtonLink, Card, Container } from '@platform/ui-kit';

export interface Game {
  title: string;
  platform: string;
  price: string;
  region: string;
  inStock: boolean;
}

export function GameKeyCard({ title, platform, price, region, inStock }: Game) {
  return (
    <Card className="flex h-full flex-col">
      <p className="text-sm font-semibold text-accent">{platform} key</p>
      <h3 className="mt-1 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted">Region: {region}</p>
      <p className="mt-4 mb-4 grow text-3xl font-bold">{price}</p>
      {inStock ? (
        <ButtonLink href="#catalog" aria-label={`Buy ${title}`}>
          Buy
        </ButtonLink>
      ) : (
        <p className="py-2.5 text-center font-semibold text-muted">Out of stock</p>
      )}
    </Card>
  );
}

export function GameCatalog({ title, games }: { title: string; games: Game[] }) {
  return (
    <section id="catalog">
      <Container className="py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <li key={`${game.title}-${game.platform}-${game.region}`}>
              <GameKeyCard {...game} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
