import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function EnterpriseScalingPage() {
  const enterpriseTopics = [
    {
      title: "Bundle Analysis & Optimization",
      description: "Use Next.js Bundle Analyzer to identify and remove large dependencies that slow down your app.",
      href: "/enterprise-scaling/bundle-analysis",
      concepts: ["Bundle analyzer", "Tree shaking", "Code splitting", "Dependency optimization"]
    },
    {
      title: "Advanced Caching Strategies",
      description: "Master Request Memoization, Data Cache, Full Route Cache, and Router Cache differences.",
      href: "/enterprise-scaling/caching-strategies",
      concepts: ["Request memoization", "Data cache", "Route cache", "Router cache"]
    },
    {
      title: "Instrumentation & Monitoring",
      description: "Use instrumentation.ts for server startup code, error monitoring, and OpenTelemetry.",
      href: "/enterprise-scaling/instrumentation",
      concepts: ["instrumentation.ts", "Error monitoring", "OpenTelemetry", "Performance tracking"]
    },
    {
      title: "Multi-tenant Architecture",
      description: "Build architectures supporting multiple domains and tenant isolation.",
      href: "/enterprise-scaling/multi-tenant",
      concepts: ["Domain routing", "Tenant isolation", "Shared resources", "Data segregation"]
    },
    {
      title: "Multi-zone Deployment",
      description: "Split large apps into smaller, independent Next.js projects that behave as one.",
      href: "/enterprise-scaling/multi-zone",
      concepts: ["Zone routing", "Micro-frontends", "Independent deployment", "Shared state"]
    },
    {
      title: "Performance at Scale",
      description: "Optimize for high-traffic applications with advanced performance patterns.",
      href: "/enterprise-scaling/performance-scale",
      concepts: ["Load balancing", "CDN optimization", "Database scaling", "Caching layers"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Performance & Enterprise Scaling
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master enterprise-level performance optimization, scaling strategies, and monitoring for high-traffic applications.
          </p>
        </div>

        {/* Caching Architecture */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Next.js Caching Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Request Memoization</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                Deduplicates identical requests during a single render pass.
              </p>
              <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                <li>• Automatic for fetch() requests</li>
                <li>• Same URL + options = single request</li>
                <li>• Resets after render completes</li>
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Data Cache</h3>
              <p className="text-sm text-green-700 dark:text-green-300 mb-2">
                Persistent cache across requests and deployments.
              </p>
              <ul className="text-xs text-green-600 dark:text-green-400 space-y-1">
                <li>• Controlled by cache options</li>
                <li>• Survives server restarts</li>
                <li>• Can be revalidated on-demand</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Full Route Cache</h3>
              <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">
                Caches rendered routes at build time or first request.
              </p>
              <ul className="text-xs text-purple-600 dark:text-purple-400 space-y-1">
                <li>• Static and dynamic routes</li>
                <li>• Reduces server load</li>
                <li>• Invalidated by revalidation</li>
              </ul>
            </div>
            
            <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Router Cache</h3>
              <p className="text-sm text-orange-700 dark:text-orange-300 mb-2">
                Client-side cache for visited routes.
              </p>
              <ul className="text-xs text-orange-600 dark:text-orange-400 space-y-1">
                <li>• Prefetched routes</li>
                <li>• Instant navigation</li>
                <li>• Configurable duration</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bundle Analysis Example */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📈 Bundle Analysis & Optimization
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Setup Bundle Analyzer</h3>
          <CodeBlock 
            language="bash"
            code={`# Install bundle analyzer
npm install --save-dev @next/bundle-analyzer

# Add to package.json scripts
"analyze": "ANALYZE=true next build"`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Configure next.config.js</h3>
          <CodeBlock 
            language="javascript"
            code={`const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Bundle optimization
  experimental: {
    optimizePackageImports: ['lodash', 'date-fns'],
  },
  
  // Webpack optimization
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      // Tree shaking optimization
      config.optimization.usedExports = true;
      config.optimization.sideEffects = false;
      
      // Split chunks optimization
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\\/]node_modules[\\\/]/,
            name: 'vendors',
            priority: 10,
            reuseExistingChunk: true,
          },
          common: {
            name: 'common',
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      };
    }
    
    return config;
  },
};

module.exports = withBundleAnalyzer(nextConfig);`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Dynamic Imports for Code Splitting</h3>
          <CodeBlock 
            language="tsx"
            code={`// Dynamic import for heavy components
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));
const AdminPanel = lazy(() => import('./AdminPanel'));

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      
      <Suspense fallback={<div>Loading chart...</div>}>
        <HeavyChart />
      </Suspense>
      
      <Suspense fallback={<div>Loading admin panel...</div>}>
        <AdminPanel />
      </Suspense>
    </div>
  );
}`}
          />
        </div>

        {/* Multi-zone Architecture */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibent text-gray-900 dark:text-white mb-4">
            🏢 Multi-zone Architecture
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Zone A: Marketing Site</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• / (homepage)</li>
                <li>• /about</li>
                <li>• /pricing</li>
                <li>• /blog/*</li>
              </ul>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Zone B: Application</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• /app/*</li>
                <li>• /dashboard/*</li>
                <li>• /settings/*</li>
                <li>• /api/*</li>
              </ul>
            </div>
          </div>
          
          <CodeBlock 
            language="javascript"
            code={`// next.config.js for Zone A (Marketing)
module.exports = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/app/:path*',
          destination: 'https://app.example.com/app/:path*',
        },
      ],
    };
  },
};

// next.config.js for Zone B (Application)
module.exports = {
  basePath: '/app',
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          destination: 'https://www.example.com/',
        },
        {
          source: '/blog/:path*',
          destination: 'https://www.example.com/blog/:path*',
        },
      ],
    };
  },
};`}
          />
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {enterpriseTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📈 Enterprise Performance Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Core Web Vitals</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• LCP{` < `}2.5s</li>
                <li>• FID{` < `}100ms</li>
                <li>• CLS{` < `}0.1</li>
                <li>• TTFB{` < `}800ms</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Bundle Metrics</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Initial JS{` < `}200KB</li>
                <li>• Total bundle{` < `}1MB</li>
                <li>• Unused code{` < `}20%</li>
                <li>• Compression ratio{` > `}70%</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Scaling Metrics</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Cache hit ratio{` > `}90%</li>
                <li>• Error rate{` < `}0.1%</li>
                <li>• Availability{` > `}99.9%</li>
                <li>• Response time{` < `}200ms</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}