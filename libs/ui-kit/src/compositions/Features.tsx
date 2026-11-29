import { Container } from '../layouts/Container';
import { Card } from '../primitives/Card';

export interface FeaturesProps {
  title: string;
  items: { title: string; description: string }[];
}

export function Features({ title, items }: FeaturesProps) {
  return (
    <section id="features">
      <Container className="py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">{title}</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-muted">{item.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
