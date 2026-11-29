/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@platform/business-blocks',
    '@platform/config-schema',
    '@platform/theme-engine',
    '@platform/ui-kit',
  ],
};

export default nextConfig;
