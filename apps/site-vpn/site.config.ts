import { defineConfig } from '@platform/config-schema';

export default defineConfig({
  meta: {
    name: 'SecureVPN',
    domain: 'securevpn.example',
    title: 'SecureVPN - Fast & Private VPN Service',
    description: 'Protect your privacy with strong encryption.',
  },
  theme: { preset: 'vpn-dark' },
  business: { type: 'vpn' },
  content: {
    nav: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
    hero: {
      eyebrow: 'Demo site',
      title: 'Private browsing, wherever you connect',
      subtitle: 'Encrypt your traffic with one tap and choose where you appear to be.',
      primaryAction: { label: 'See plans', href: '#pricing' },
      secondaryAction: { label: 'How it works', href: '#features' },
    },
    features: {
      title: 'Why SecureVPN',
      items: [
        { title: 'Modern protocols', description: 'WireGuard and OpenVPN out of the box.' },
        { title: 'Global locations', description: 'Servers in the US, UK, Germany and Japan.' },
        { title: 'Every device', description: 'Apps for desktop and mobile.' },
      ],
    },
    pricing: {
      title: 'Simple pricing',
      plans: [
        {
          name: 'Monthly',
          price: '$9',
          period: 'month',
          features: ['All locations', '5 devices'],
          action: { label: 'Choose Monthly', href: '#pricing' },
        },
        {
          name: 'Yearly',
          price: '$59',
          period: 'year',
          features: ['All locations', '10 devices', 'Priority support'],
          action: { label: 'Choose Yearly', href: '#pricing' },
          highlighted: true,
        },
      ],
    },
  },
});
