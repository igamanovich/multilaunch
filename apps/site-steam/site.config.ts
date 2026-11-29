import { defineConfig } from '@platform/config-schema';

export default defineConfig({
  meta: {
    name: 'CloudKeys',
    domain: 'cloudkeys.example',
    title: 'CloudKeys',
    description: 'Game keys for PC.',
  },
  theme: { preset: 'gaming-neon' },
  business: { type: 'steam' },
  content: {
    nav: [
      { label: 'Games', href: '#catalog' },
      { label: 'How it works', href: '#features' },
    ],
    hero: {
      eyebrow: 'Demo site',
      title: 'Your next game is one key away',
      subtitle: 'PC game keys with the platform and region shown up front.',
      primaryAction: { label: 'Browse games', href: '#catalog' },
      secondaryAction: { label: 'How it works', href: '#features' },
    },
    features: {
      title: 'How it works',
      items: [
        { title: 'Pick a game', description: 'Check the platform and region before you buy.' },
        { title: 'Get your key', description: 'The key arrives by email after payment.' },
        { title: 'Activate it', description: 'Redeem the key in your game launcher.' },
      ],
    },
    catalog: {
      title: 'Game keys',
      games: [
        { title: 'Star Drift', platform: 'Steam', price: '$19' },
        { title: 'Hollow Orchard', platform: 'GOG', price: '$12' },
        { title: 'Neon Rally', platform: 'Epic', price: '$24', region: 'Europe' },
        { title: 'Deep Signal', platform: 'Steam', price: '$9' },
        { title: 'Clockwork Isles', platform: 'Steam', price: '$29', inStock: false },
        { title: 'Paper Kingdoms', platform: 'GOG', price: '$15' },
      ],
    },
  },
});
