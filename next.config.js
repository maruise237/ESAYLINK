/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['qyrrwjneeolzcayqdsur.supabase.co'],
  },
  async rewrites() {
    return [
      {
        source: '/:username',
        destination: '/profile/:username',
      },
    ];
  },
};

module.exports = nextConfig;