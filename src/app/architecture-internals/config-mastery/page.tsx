import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function ConfigMasteryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/architecture-internals" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Architecture Internals
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Next.js Config Mastery
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master next.config.js for rewrites, redirects, headers, and webpack customizations.
          </p>
        </div>

        {/* Basic Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Basic Configuration Structure
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`/** @type {import('next').NextConfig} */
const nextConfig = {
  // Basic settings
  reactStrictMode: true,
  swcMinify: true,
  
  // Experimental features
  experimental: {
    appDir: true,
    serverActions: true,
    serverComponentsExternalPackages: ['prisma', '@prisma/client'],
    optimizePackageImports: ['lucide-react', '@headlessui/react'],
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  
  // TypeScript configuration
  typescript: {
    // Dangerously allow production builds to successfully complete
    // even if your project has TypeScript errors
    ignoreBuildErrors: false,
  },
  
  // ESLint configuration
  eslint: {
    // Warning: This allows production builds to successfully complete
    // even if your project has ESLint errors
    ignoreDuringBuilds: false,
    dirs: ['pages', 'utils', 'components', 'lib'],
  },
  
  // Output configuration
  output: 'standalone', // For Docker deployments
  distDir: 'build', // Change build directory
  
  // Performance settings
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Environment variables
  env: {
    CUSTOM_KEY: 'my-value',
    API_URL: process.env.API_URL,
  },
  
  // Public runtime config (available on client)
  publicRuntimeConfig: {
    staticFolder: '/static',
  },
  
  // Server runtime config (server-only)
  serverRuntimeConfig: {
    mySecret: 'secret',
    secondSecret: process.env.SECOND_SECRET,
  },
};

module.exports = nextConfig;`}
          />
        </div>

        {/* Redirects and Rewrites */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Redirects and Rewrites
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Redirects (URL Changes)</h3>
              <CodeBlock 
                language="javascript"
                code={`async redirects() {
  return [
    // Basic redirect
    {
      source: '/old-page',
      destination: '/new-page',
      permanent: true, // 308 redirect
    },
    
    // Redirect with path parameters
    {
      source: '/blog/:slug*',
      destination: '/news/:slug*',
      permanent: false, // 307 redirect
    },
    
    // Conditional redirect with has
    {
      source: '/dashboard',
      destination: '/login',
      has: [
        {
          type: 'cookie',
          key: 'authorized',
          value: 'false',
        },
      ],
      permanent: false,
    },
    
    // Redirect based on headers
    {
      source: '/mobile-app',
      destination: '/app-store',
      has: [
        {
          type: 'header',
          key: 'user-agent',
          value: '.*Mobile.*',
        },
      ],
      permanent: false,
    },
    
    // Redirect with query parameters
    {
      source: '/search',
      destination: '/search/results?q=:query',
      has: [
        {
          type: 'query',
          key: 'query',
        },
      ],
      permanent: false,
    },
    
    // Wildcard redirect
    {
      source: '/api/v1/:path*',
      destination: '/api/v2/:path*',
      permanent: true,
    },
  ];
},`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Rewrites (Proxy/Internal Routing)</h3>
              <CodeBlock 
                language="javascript"
                code={`async rewrites() {
  return {
    // Before files (checked before pages/public files)
    beforeFiles: [
      {
        source: '/api/proxy/:path*',
        destination: 'https://external-api.com/:path*',
      },
    ],
    
    // After files (checked after pages/public files)
    afterFiles: [
      {
        source: '/blog/:slug',
        destination: '/blog/post?slug=:slug',
      },
    ],
    
    // Fallback (checked after pages/public files and afterFiles)
    fallback: [
      {
        source: '/:path*',
        destination: 'https://fallback-domain.com/:path*',
      },
    ],
  };
  
  // Or simple array format
  return [
    // API proxy
    {
      source: '/api/users/:path*',
      destination: 'https://jsonplaceholder.typicode.com/users/:path*',
    },
    
    // Internal rewrite
    {
      source: '/dashboard/:path*',
      destination: '/app/dashboard/:path*',
    },
    
    // Rewrite with conditions
    {
      source: '/admin/:path*',
      destination: '/admin/login',
      has: [
        {
          type: 'cookie',
          key: 'admin-token',
        },
      ],
    },
  ];
},`}
              />
            </div>
          </div>
        </div>

        {/* Headers Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🛡️ Security Headers and CORS
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`async headers() {
  return [
    // Security headers for all routes
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        },
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
        },
      ],
    },
    
    // CORS headers for API routes
    {
      source: '/api/:path*',
      headers: [
        {
          key: 'Access-Control-Allow-Origin',
          value: process.env.NODE_ENV === 'production' 
            ? 'https://yourdomain.com' 
            : '*'
        },
        {
          key: 'Access-Control-Allow-Methods',
          value: 'GET, POST, PUT, DELETE, OPTIONS'
        },
        {
          key: 'Access-Control-Allow-Headers',
          value: 'Content-Type, Authorization, X-Requested-With'
        },
        {
          key: 'Access-Control-Max-Age',
          value: '86400'
        },
      ],
    },
    
    // Cache headers for static assets
    {
      source: '/static/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable'
        },
      ],
    },
    
    // Custom headers for specific routes
    {
      source: '/dashboard/:path*',
      headers: [
        {
          key: 'X-Custom-Header',
          value: 'dashboard-area'
        },
      ],
    },
  ];
},`}
          />
        </div>

        {/* Image Optimization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🖼️ Image Optimization Configuration
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`images: {
  // External domains for next/image
  domains: [
    'example.com',
    'cdn.example.com',
    'images.unsplash.com',
    'avatars.githubusercontent.com',
  ],
  
  // Remote patterns (more flexible than domains)
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '**.example.com',
      port: '',
      pathname: '/images/**',
    },
    {
      protocol: 'https',
      hostname: 'cdn.shopify.com',
      pathname: '/s/files/**',
    },
  ],
  
  // Image formats
  formats: ['image/webp', 'image/avif'],
  
  // Device sizes for responsive images
  deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  
  // Image sizes for different layouts
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  
  // Quality settings
  quality: 75,
  
  // Disable static imports
  disableStaticImages: false,
  
  // Minimize first load JS
  minimumCacheTTL: 60,
  
  // Custom loader
  loader: 'custom',
  loaderFile: './my-loader.js',
  
  // Dangerous allow SVG
  dangerouslyAllowSVG: true,
  contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
},`}
          />
        </div>

        {/* Webpack Customization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🛠️ Webpack Customization
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`const path = require('path');

module.exports = {
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Custom alias
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@utils': path.resolve(__dirname, 'src/utils'),
      '@styles': path.resolve(__dirname, 'src/styles'),
    };
    
    // Add custom loaders
    config.module.rules.push(
      // SVG loader
      {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      },
      
      // GLSL shader loader
      {
        test: /\.(glsl|vs|fs|vert|frag)$/,
        use: ['raw-loader', 'glslify-loader'],
      },
      
      // Web Workers
      {
        test: /\.worker\.(js|ts)$/,
        use: {
          loader: 'worker-loader',
          options: {
            name: 'static/[hash].worker.js',
            publicPath: '/_next/',
          },
        },
      }
    );
    
    // Ignore certain modules on server
    if (isServer) {
      config.externals.push('canvas', 'jsdom');
    }
    
    // Add plugins
    config.plugins.push(
      new webpack.DefinePlugin({
        __DEV__: dev,
        __BUILD_ID__: JSON.stringify(buildId),
        __IS_SERVER__: isServer,
      })
    );
    
    // Modify optimization
    if (!dev && !isServer) {
      config.optimization.splitChunks.chunks = 'all';
      config.optimization.splitChunks.cacheGroups = {
        ...config.optimization.splitChunks.cacheGroups,
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
        },
      };
    }
    
    // Bundle analyzer
    if (process.env.ANALYZE === 'true') {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
          openAnalyzer: false,
        })
      );
    }
    
    return config;
  },
};`}
          />
        </div>

        {/* Environment-Specific Configs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🌍 Environment-Specific Configuration
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`// next.config.js
const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = require('next/constants');

module.exports = (phase, { defaultConfig }) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  const isProd = phase === PHASE_PRODUCTION_BUILD;
  
  const config = {
    ...defaultConfig,
    
    // Base configuration
    reactStrictMode: true,
    swcMinify: true,
    
    // Environment-specific settings
    ...(isDev && {
      // Development only
      experimental: {
        appDir: true,
      },
      webpack: (config) => {
        config.watchOptions = {
          poll: 1000,
          aggregateTimeout: 300,
        };
        return config;
      },
    }),
    
    ...(isProd && {
      // Production only
      output: 'standalone',
      compress: true,
      poweredByHeader: false,
      generateEtags: false,
      
      // Production optimizations
      experimental: {
        optimizeCss: true,
        optimizePackageImports: ['lucide-react'],
      },
    }),
  };
  
  return config;
};

// Alternative: Using environment variables
const nextConfig = {
  reactStrictMode: true,
  
  // Conditional configuration
  ...(process.env.NODE_ENV === 'development' && {
    experimental: {
      appDir: true,
    },
  }),
  
  ...(process.env.NODE_ENV === 'production' && {
    output: 'standalone',
    compress: true,
  }),
  
  // Feature flags
  ...(process.env.ENABLE_EXPERIMENTAL_FEATURES === 'true' && {
    experimental: {
      serverActions: true,
      turbo: true,
    },
  }),
};

module.exports = nextConfig;`}
          />
        </div>

        {/* Advanced Configuration Patterns */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Advanced Configuration Patterns
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Multi-Zone Configuration</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js for main app
module.exports = {
  async rewrites() {
    return [
      {
        source: '/blog/:path*',
        destination: 'https://blog.example.com/:path*',
      },
      {
        source: '/docs/:path*',
        destination: 'https://docs.example.com/:path*',
      },
    ];
  },
  
  // Exclude blog and docs from build
  async redirects() {
    return [
      {
        source: '/blog',
        destination: 'https://blog.example.com',
        permanent: false,
      },
    ];
  },
};`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Plugin-Based Configuration</h3>
              <CodeBlock 
                language="javascript"
                code={`// plugins/withBundleAnalyzer.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

// plugins/withPWA.js
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
});

// next.config.js
const withBundleAnalyzer = require('./plugins/withBundleAnalyzer');
const withPWA = require('./plugins/withPWA');

const nextConfig = {
  reactStrictMode: true,
  // ... other config
};

// Compose plugins
module.exports = withBundleAnalyzer(withPWA(nextConfig));`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Dynamic Configuration</h3>
              <CodeBlock 
                language="javascript"
                code={`// utils/getConfig.js
const getRedirects = async () => {
  // Fetch redirects from CMS or database
  const response = await fetch('https://cms.example.com/api/redirects');
  const redirects = await response.json();
  
  return redirects.map(redirect => ({
    source: redirect.from,
    destination: redirect.to,
    permanent: redirect.permanent,
  }));
};

// next.config.js
module.exports = async () => {
  const redirects = await getRedirects();
  
  return {
    async redirects() {
      return [
        ...redirects,
        // Static redirects
        {
          source: '/old-page',
          destination: '/new-page',
          permanent: true,
        },
      ];
    },
  };
};`}
              />
            </div>
          </div>
        </div>

        {/* Configuration Best Practices */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🏆 Configuration Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do's</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Use TypeScript:</strong> Add proper type annotations</li>
                <li>• <strong>Environment-specific:</strong> Separate dev/prod configs</li>
                <li>• <strong>Security headers:</strong> Always add security headers</li>
                <li>• <strong>Performance:</strong> Enable compression and minification</li>
                <li>• <strong>Monitoring:</strong> Add bundle analysis in CI/CD</li>
                <li>• <strong>Documentation:</strong> Comment complex configurations</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don'ts</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Hardcode secrets:</strong> Use environment variables</li>
                <li>• <strong>Ignore TypeScript:</strong> Don't set ignoreBuildErrors: true</li>
                <li>• <strong>Overly complex webpack:</strong> Keep modifications simple</li>
                <li>• <strong>Too many redirects:</strong> Can impact performance</li>
                <li>• <strong>Disable security:</strong> Don't remove security headers</li>
                <li>• <strong>Large configs:</strong> Split into multiple files</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Configuration Testing</h3>
            <CodeBlock 
              language="bash"
              code={`# Test configuration
npm run build
npm run start

# Analyze bundle
ANALYZE=true npm run build

# Test redirects
curl -I http://localhost:3000/old-page

# Validate headers
curl -I http://localhost:3000/api/test

# Check image optimization
curl -I "http://localhost:3000/_next/image?url=/test.jpg&w=640&q=75"`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}