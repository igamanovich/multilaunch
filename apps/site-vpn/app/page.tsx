import { GameCatalog } from '@platform/business-blocks';
import { Features, Footer, Header, Hero, Pricing } from '@platform/ui-kit';
import config from '../site.config';

export default function HomePage() {
  const { meta, content } = config;

  return (
    <>
      <Header brand={meta.name} links={content.nav} />
      <main>
        <Hero {...content.hero} />
        <Features {...content.features} />
        {content.catalog && <GameCatalog {...content.catalog} />}
        {content.pricing && <Pricing {...content.pricing} />}
      </main>
      <Footer brand={meta.name} domain={meta.domain} />
    </>
  );
}
