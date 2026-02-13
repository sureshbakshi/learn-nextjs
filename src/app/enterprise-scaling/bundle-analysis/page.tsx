import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function BundleAnalysisPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/enterprise-scaling" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Enterprise Scaling
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Bundle Analysis & Optimization
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Use Next.js Bundle Analyzer to identify and remove large dependencies that slow down your app.
          </p>
        </div>

        {/* Installation & Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📦 Installation & Setup
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Install Bundle Analyzer</h3>
          <CodeBlock 
            language="bash"
            code={`# Install the Next.js bundle analyzer
npm install --save-dev @next/bundle-analyzer

# Or with yarn
yarn add --dev @next/bundle-analyzer

# Or with pnpm
pnpm add --save-dev @next/bundle-analyzer`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Configure next.config.js</h3>
          <CodeBlock 
            language="javascript"
            code={`const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your existing config
  experimental: {
    // Optimize package imports
    optimizePackageImports: [
      'lodash',
      'date-fns', 
      '@mui/material',
      '@mui/icons-material',
      'recharts'
    ],
  },
  
  // Advanced webpack optimization
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      // Enable tree shaking
      config.optimization.usedExports = true;
      config.optimization.sideEffects = false;
      
      // Optimize chunk splitting
      config.optimization.splitChunks = {
        chunks: 'all',
        minSize: 20000,
        maxSize: 244000,
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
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
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
            name: 'react',
            priority: 20,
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

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Add NPM Scripts</h3>
          <CodeBlock 
            language="json"
            code={`{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "analyze": "ANALYZE=true next build",
    "analyze:server": "BUNDLE_ANALYZE=server next build",
    "analyze:browser": "BUNDLE_ANALYZE=browser next build"
  }
}`}
          />
        </div>

        {/* Running Analysis */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 Running Bundle Analysis
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Full Analysis</h3>
              <CodeBlock 
                language="bash"
                code={`# Analyze both client and server bundles
npm run analyze

# This will:
# 1. Build your app
# 2. Generate bundle reports
# 3. Open interactive visualizations`}
              />
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Targeted Analysis</h3>
              <CodeBlock 
                language="bash"
                code={`# Analyze only client bundle
npm run analyze:browser

# Analyze only server bundle
npm run analyze:server`}
              />
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">🔎 What to Look For</h3>
            <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-2">
              <li>• <strong>Large Dependencies:</strong> Libraries taking up significant space</li>
              <li>• <strong>Duplicate Code:</strong> Same modules included multiple times</li>
              <li>• <strong>Unused Exports:</strong> Tree-shaking opportunities</li>
              <li>• <strong>Heavy Pages:</strong> Routes with excessive bundle size</li>
              <li>• <strong>Vendor Chunks:</strong> Third-party library optimization</li>
            </ul>
          </div>
        </div>

        {/* Optimization Strategies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Optimization Strategies
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Dynamic Imports & Code Splitting</h3>
          <CodeBlock 
            language="tsx"
            code={`// ❌ Static import (loads immediately)
import HeavyChart from './HeavyChart';
import AdminPanel from './AdminPanel';

// ✅ Dynamic import (loads on demand)
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));
const AdminPanel = lazy(() => import('./AdminPanel'));

export default function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      <h1>Dashboard</h1>
      
      {showChart && (
        <Suspense fallback={<ChartSkeleton />}>
          <HeavyChart />
        </Suspense>
      )}
      
      {isAdmin && (
        <Suspense fallback={<AdminSkeleton />}>
          <AdminPanel />
        </Suspense>
      )}
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">2. Optimize Third-Party Libraries</h3>
          <CodeBlock 
            language="tsx"
            code={`// ❌ Import entire library
import _ from 'lodash';
import * as dateFns from 'date-fns';

// ✅ Import only what you need
import { debounce, throttle } from 'lodash';
import { format, parseISO } from 'date-fns';

// ✅ Use babel plugin for automatic optimization
// babel-plugin-import or babel-plugin-lodash

// ✅ For Material-UI
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
// Instead of:
// import { Button, TextField } from '@mui/material';`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">3. Remove Unused Dependencies</h3>
          <CodeBlock 
            language="bash"
            code={`# Find unused dependencies
npx depcheck

# Remove unused packages
npm uninstall unused-package-1 unused-package-2

# Audit for security and size
npm audit
npx bundlephobia-cli`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">4. Optimize Images and Assets</h3>
          <CodeBlock 
            language="tsx"
            code={`// ✅ Use Next.js Image component
import Image from 'next/image';

export default function OptimizedGallery() {
  return (
    <div>
      {/* Automatic optimization, lazy loading, responsive */}
      <Image
        src="/hero-image.jpg"
        alt="Hero"
        width={800}
        height={400}
        priority // For above-the-fold images
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
      />
      
      {/* For dynamic images */}
      <Image
        src={user.avatar}
        alt={user.name}
        width={50}
        height={50}
        className="rounded-full"
      />
    </div>
  );
}`}
          />
        </div>

        {/* Performance Monitoring */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Performance Monitoring
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Bundle Size Tracking</h3>
          <CodeBlock 
            language="javascript"
            code={`// .github/workflows/bundle-analysis.yml
name: Bundle Analysis

on:
  pull_request:
    branches: [main]

jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run build
      
      # Compare bundle sizes
      - name: Analyze bundle
        run: |
          npm run analyze
          # Upload results or comment on PR`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Runtime Performance Monitoring</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/performance.ts
export function measurePerformance() {
  if (typeof window !== 'undefined' && 'performance' in window) {
    // Core Web Vitals
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(console.log);
      getFID(console.log);
      getFCP(console.log);
      getLCP(console.log);
      getTTFB(console.log);
    });
  }
}

// pages/_app.tsx
import { measurePerformance } from '../lib/performance';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    measurePerformance();
  }, []);

  return <Component {...pageProps} />;
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Bundle Optimization Checklist
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use dynamic imports for heavy components</li>
                <li>• Import only needed functions from libraries</li>
                <li>• Enable tree shaking in webpack config</li>
                <li>• Optimize images with Next.js Image component</li>
                <li>• Use bundle analyzer regularly</li>
                <li>• Monitor Core Web Vitals</li>
                <li>• Set up CI/CD bundle size tracking</li>
                <li>• Use compression (gzip/brotli)</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Import entire libraries when you need one function</li>
                <li>• Include unused dependencies</li>
                <li>• Load heavy components on initial page load</li>
                <li>• Ignore bundle size warnings</li>
                <li>• Use unoptimized images</li>
                <li>• Skip performance monitoring</li>
                <li>• Forget to analyze after major changes</li>
                <li>• Ignore polyfills for modern browsers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}