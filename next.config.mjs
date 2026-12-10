/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // pageExtensions: ['StatsSection.tsx', 'HomePage.tsx'], //to address build issue
  output: 'standalone',
  async redirects() {
    return ['/1b-spaces', '/map', '/portal/login'].map((source) => ({
      source,
      destination: '/',
      permanent: false,
    }))
  },
  // logging: {
  //   fetches: {
  //     fullUrl: true,
  //     hmrRefreshes: true,
  //   },
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn-1bfs.imgix.net',
        port: '',
      },
    ],
  },
}

export default nextConfig
