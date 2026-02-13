import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function ArchitectureInternalsPage() {
  const architectureTopics = [
    {
      title: "Request Lifecycle",
      description: "Understand how requests flow from Edge through Middleware to App Router and client.",
      href: "/architecture-internals/request-lifecycle",
      concepts: ["Edge processing", "Middleware execution", "App Router", "Client hydration"]
    },
    {
      title: "Custom Server Setup",
      description: "Learn when and how to use Custom Server with Express for specialized requirements.",
      href: "/architecture-internals/custom-server",
      concepts: ["Express integration", "Custom routing", "Middleware setup", "Performance trade-offs"]
    },
    {
      title: "Hydration Internals",
      description: "Deep dive into React hydration process and avoiding hydration mismatch errors.",
      href: "/architecture-internals/hydration-internals",
      concepts: ["SSR to CSR", "Hydration errors", "Selective hydration", "Performance optimization"]
    },
    {
      title: "Next.js Config Mastery",
      description: "Master next.config.js for rewrites, redirects, headers, and webpack customizations.",
      href: "/architecture-internals/config-mastery",
      concepts: ["Rewrites", "Redirects", "Headers", "Webpack config"]
    },
    {
      title: "Bundle Analysis",
      description: "Use Next.js Bundle Analyzer to identify and optimize large dependencies.",
      href: "/architecture-internals/bundle-analysis",
      concepts: ["Bundle analyzer", "Tree shaking", "Code splitting", "Dependency optimization"]
    },
    {
      title: "Instrumentation",
      description: "Use instrumentation.ts for server startup code, monitoring, and OpenTelemetry.",
      href: "/architecture-internals/instrumentation",
      concepts: ["Server startup", "Error monitoring", "OpenTelemetry", "Performance tracking"]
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
            Advanced Architecture & Internals
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Deep dive into Next.js internals, request lifecycle, and advanced architectural patterns.
          </p>
        </div>

        {/* Request Lifecycle Diagram */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Request Lifecycle Flow
          </h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">Edge Network</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Request hits Vercel Edge Network or CDN</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">Middleware</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">middleware.ts executes on Edge Runtime</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">App Router</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Route matching and Server Component rendering</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">4</div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">Client Hydration</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">React attaches to server-rendered HTML</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hydration Deep Dive */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            💧 Hydration Process Deep Dive
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Server-Side Rendering</h3>
          <CodeBlock 
            language="tsx"
            code={`// Server Component (runs on server)
export default async function ServerComponent() {
  const data = await fetch('https://api.example.com/data');
  const result = await data.json();
  
  return (
    <div>
      <h1>{result.title}</h1>
      <ClientComponent initialData={result} />
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Client-Side Hydration</h3>
          <CodeBlock 
            language="tsx"
            code={`// Client Component (hydrates on client)
'use client';

import { useState, useEffect } from 'react';

export default function ClientComponent({ initialData }) {
  const [data, setData] = useState(initialData);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Avoid hydration mismatch
  if (!isClient) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      <p>{data.description}</p>
      <button onClick={() => setData({...data, updated: true})}>
        Update
      </button>
    </div>
  );
}`}
          />

          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚠️ Common Hydration Issues:</h4>
            <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
              <li>• Different content between server and client render</li>
              <li>• Using browser-only APIs during SSR</li>
              <li>• Date/time differences between server and client</li>
              <li>• Random values that differ between renders</li>
            </ul>
          </div>
        </div>

        {/* Next.js Config Examples */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Advanced next.config.js Configuration
          </h2>
          
          <CodeBlock 
            language="javascript"
            code={`/** @type {import('next').NextConfig} */
const nextConfig = {
  // Experimental features
  experimental: {
    appDir: true,
    serverActions: true,
    serverComponentsExternalPackages: ['prisma'],
  },
  
  // Image optimization
  images: {
    domains: ['example.com', 'cdn.example.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  
  // Redirects
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/new-page',
        permanent: true,
      },
    ];
  },
  
  // Rewrites for API proxying
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://external-api.com/:path*',
      },
    ];
  },
  
  // Custom headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
    ];
  },
  
  // Webpack customization
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Custom webpack configuration
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
    };
    
    return config;
  },
  
  // Environment variables
  env: {
    CUSTOM_KEY: 'my-value',
  },
  
  // Output configuration
  output: 'standalone', // For Docker deployments
  
  // Compression
  compress: true,
  
  // PoweredBy header
  poweredByHeader: false,
};

module.exports = nextConfig;`}
          />
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {architectureTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Performance Monitoring */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📈 Performance Monitoring & Instrumentation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Core Web Vitals</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Largest Contentful Paint (LCP)</li>
                <li>• First Input Delay (FID)</li>
                <li>• Cumulative Layout Shift (CLS)</li>
                <li>• Time to First Byte (TTFB)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Monitoring Tools</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Vercel Analytics</li>
                <li>• Google PageSpeed Insights</li>
                <li>• Lighthouse CI</li>
                <li>• OpenTelemetry integration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}