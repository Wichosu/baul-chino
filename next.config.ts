import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // the download page was folded into the audio page: every book now has its
  // own ZIP button, so the separate page only split the same links in two
  async redirects() {
    return [
      {
        source: '/hsk-audios-download',
        destination: '/hsk-audios',
        permanent: true,
      },
      {
        source: '/es/hsk-audios-download',
        destination: '/es/hsk-audios',
        permanent: true,
      },
      {
        source: '/en/hsk-audios-download',
        destination: '/en/hsk-audios',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.baulchino.com',
        pathname: '/hsk-mock-tests/**',
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
