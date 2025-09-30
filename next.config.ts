import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // This is required to allow the Next.js dev server to be accessed from
  // the Firebase Studio preview pane.
  allowedDevOrigins: [
    '*.cluster-xpmcxs2fjnhg6xvn446ubtgpio.cloudworkstations.dev',
    '6000-firebase-studio-1758997955832.cluster-xpmcxs2fjnhg6xvn446ubtgpio.cloudworkstations.dev',
    '9000-firebase-studio-1758997955832.cluster-xpmcxs2fjnhg6xvn446ubtgpio.cloudworkstations.dev'
  ],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
