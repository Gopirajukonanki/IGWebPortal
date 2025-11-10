/** @type {import('next').NextConfig} */
const dotenv = require('dotenv');

dotenv.config();


const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
          {
        protocol: 'http',
        hostname: 'localhost',
        port: '3045',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.ignitingminds.org',
        port: '',
        pathname: '/**',
      },
	  {
        protocol: 'https',
        hostname: 'api.walkforgreen.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'igbucket.ap-south-1.linodeobjects.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://code.jquery.com https://cdnjs.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://www.gstatic.com https://maps.googleapis.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
              "img-src 'self' data: https: blob:",
              "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
              "connect-src 'self' http://localhost:3045 https://api.ignitingminds.org https://api.walkforgreen.org https://www.google-analytics.com https://analytics.google.com https://maps.googleapis.com",
              "frame-src 'self' https://www.youtube.com https://www.facebook.com https://www.instagram.com",
              "object-src 'none'",
              "media-src 'self' https:",
              "worker-src 'self' blob:",
              "child-src 'self' blob:",
              "form-action 'self'",
              "base-uri 'self'",
              "manifest-src 'self'",
              "upgrade-insecure-requests"
            ].join('; ')
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/im-proxy/:path*',
        destination: 'https://api.ignitingminds.org/:path*',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/js/timer.js',
        destination: '/not-found',
        permanent: false,
      },
      // Fix case sensitivity issues
      
      {
        source: '/trademarkpolicy',
        destination: '/TrademarkPolicy',
        permanent: true,
      },
      {
        source: '/terms-condition',
        destination: '/Terms-condition',
        permanent: true,
      },
      // Common URL variations
      
      {
        source: '/terms-and-conditions',
        destination: '/Terms-condition',
        permanent: true,
      },
     
    ];
  },
    env: {
        LOGO_BLACK: process.env.NEXT_PUBLIC_LOGO_BLACK,
        LOGO_WHITE: process.env.NEXT_PUBLIC_LOGO_WHITE,
        API_ROUTE: process.env.NEXT_PUBLIC_API_ROUTE,
        API_ROUTE2: process.env.NEXT_PUBLIC_API_ROUTE2,
        USER_ID: process.env.NEXT_PUBLIC_USER_ID,
        CLIENT_ID: process.env.NEXT_PUBLIC_CLIENT_ID,
        BROWSER_ID: process.env.NEXT_PUBLIC_BROWSER_ID,
      },
};

module.exports = nextConfig;
