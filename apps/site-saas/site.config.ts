import { defineConfig } from '@platform/config-schema';

export default defineConfig({
  meta: {
    name: 'ProTools',
    domain: 'protools.example',
    title: 'ProTools - Project tracking for small teams',
    description: 'Plan work, track progress and ship on time.',
  },
  theme: { preset: 'saas-light' },
  business: { type: 'saas' },
  content: {
    nav: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
    hero: {
      eyebrow: 'Demo site',
      title: 'Ship on time without the busywork',
      subtitle: 'One place for your team to plan work, follow progress and spot blockers early.',
      primaryAction: { label: 'Compare plans', href: '#pricing' },
      secondaryAction: { label: 'Explore features', href: '#features' },
    },
    features: {
      title: 'Built for small teams',
      items: [
        { title: 'Clear boards', description: 'See who is doing what at a glance.' },
        { title: 'Integrations', description: 'Connect the tools you already use.' },
        { title: 'Reports', description: 'Weekly progress without manual updates.' },
      ],
    },
    pricing: {
      title: 'Plans that grow with you',
      plans: [
        {
          name: 'Free',
          price: '$0',
          features: ['3 projects', '5 members'],
          action: { label: 'Choose Free', href: '#pricing' },
        },
        {
          name: 'Pro',
          price: '$12',
          period: 'user / month',
          features: ['Unlimited projects', 'Integrations', 'Reports'],
          action: { label: 'Choose Pro', href: '#pricing' },
          highlighted: true,
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          features: ['Single sign-on', 'Audit log', 'Dedicated support'],
          action: { label: 'Choose Enterprise', href: '#pricing' },
        },
      ],
    },
  },
});
