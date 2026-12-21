/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './image-loader.js',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**', 
      },
      {
        protocol: 'http', 
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      // 1. Pattern for Convex Subdomain Traffic (Fallback/Direct)
      {
        protocol: 'https',
        hostname: 'brave-dinosaur-650.convex.cloud',
        pathname: '/api/storage/**',
      },
      // 3. Pattern for nginx proxy on VPS (third country)
      {
        protocol: 'https',
        hostname: 'proxy.bereg-go.ru',
        pathname: '/event-images/**',
      },
      {
        protocol: 'https',
        hostname: 'proxy.bereg-go.ru',
        pathname: '/unsplash/**',
      },
    ],
    unoptimized: false
  },
  staticPageGenerationTimeout: 120, 
}

export default nextConfig;
