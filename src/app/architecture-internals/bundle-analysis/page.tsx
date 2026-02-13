import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function BundleAnalysisPage() {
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
            Bundle Analysis
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Use Next.js Bundle Analyzer to identify and optimize large dependencies.
          </p>
        </div>

        {/* Setup Bundle Analyzer */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Setting Up Bundle Analyzer
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Install Bundle Analyzer</h3>
              <CodeBlock 
                language="bash"
                code={`npm install --save-dev @next/bundle-analyzer
# or
yarn add --dev @next/bundle-analyzer`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Configure next.config.js</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: true, // Automatically open in browser
});

module.exports = withBundleAnalyzer({
  // Your existing Next.js config
  reactStrictMode: true,
  swcMinify: true,
  
  // Additional webpack config for analysis
  webpack: (config, { dev, isServer }) => {
    // Add source maps in production for better analysis
    if (!dev && !isServer) {
      config.devtool = 'source-map';
    }
    
    return config;
  },
});`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Add Scripts to package.json</h3>
              <CodeBlock 
                language="json"
                code={`{
  "scripts": {
    "build": "next build",
    "analyze": "ANALYZE=true next build",
    "analyze:server": "BUNDLE_ANALYZE=server next build",
    "analyze:browser": "BUNDLE_ANALYZE=browser next build"
  }
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">4. Run Analysis</h3>
              <CodeBlock 
                language="bash"
                code={`# Analyze both client and server bundles
npm run analyze

# Analyze only client bundle
ANALYZE=true npm run build

# Analyze with custom settings
ANALYZE=true ANALYZE_OPEN=false npm run build`}
              />
            </div>
          </div>
        </div>

        {/* Understanding Bundle Analysis */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 Understanding Bundle Analysis Results
          </h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Client Bundle</h3>
                <ul className="text-sm text-blue-600 dark:text-blue-300 space-y-1">
                  <li>• JavaScript sent to browser</li>
                  <li>• React components and libraries</li>
                  <li>• Client-side dependencies</li>
                  <li>• CSS and styles</li>
                </ul>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Server Bundle</h3>
                <ul className="text-sm text-green-600 dark:text-green-300 space-y-1">
                  <li>• Server-side code</li>
                  <li>• API routes and middleware</li>
                  <li>• Server components</li>
                  <li>• Node.js dependencies</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Key Metrics to Monitor</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Bundle Size</h4>
                  <p className="text-sm text-yellow-600 dark:text-yellow-300">Total size of JavaScript bundles</p>
                </div>
                
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Chunk Distribution</h4>
                  <p className="text-sm text-purple-600 dark:text-purple-300">How code is split across chunks</p>
                </div>
                
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">Large Dependencies</h4>
                  <p className="text-sm text-red-600 dark:text-red-300">Heavy libraries affecting performance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Common Bundle Issues */}
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-red-800 dark:text-red-200 mb-4">
            ⚠️ Common Bundle Issues and Solutions
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-3">1. Large Third-Party Libraries</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problem</h4>
                  <CodeBlock 
                    language="javascript"
                    code={`// Importing entire library
import _ from 'lodash'; // ~70KB
import moment from 'moment'; // ~67KB
import * as antd from 'antd'; // ~500KB+

// Using heavy date library
import moment from 'moment';
const date = moment().format('YYYY-MM-DD');`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Solution</h4>
                  <CodeBlock 
                    language="javascript"
                    code={`// Tree-shakable imports
import { debounce, throttle } from 'lodash-es';
import { format } from 'date-fns'; // ~2KB
import { Button, Input } from 'antd';

// Lightweight alternative
import { format } from 'date-fns';
const date = format(new Date(), 'yyyy-MM-dd');`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-3">2. Duplicate Dependencies</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problem</h4>
                  <CodeBlock 
                    language="json"
                    code={`// package.json - Multiple React versions
{
  "dependencies": {
    "react": "^18.0.0",
    "some-package": "^1.0.0" // Uses React 17
  }
}

// Results in duplicate React in bundle`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Solution</h4>
                  <CodeBlock 
                    language="javascript"
                    code={`// webpack config in next.config.js
module.exports = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'react': path.resolve('./node_modules/react'),
      'react-dom': path.resolve('./node_modules/react-dom'),
    };
    return config;
  },
};`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-3">3. Inefficient Code Splitting</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problem</h4>
                  <CodeBlock 
                    language="javascript"
                    code={`// All components in one large chunk
import HeavyChart from './HeavyChart';
import HeavyMap from './HeavyMap';
import HeavyEditor from './HeavyEditor';

export default function Dashboard() {
  return (
    <div>
      <HeavyChart />
      <HeavyMap />
      <HeavyEditor />
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Solution</h4>
                  <CodeBlock 
                    language="javascript"
                    code={`import dynamic from 'next/dynamic';

// Lazy load heavy components
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading chart...</div>,
});

const HeavyMap = dynamic(() => import('./HeavyMap'), {
  ssr: false, // Client-only
});

export default function Dashboard() {
  return (
    <div>
      <HeavyChart />
      <HeavyMap />
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Optimization Strategies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Bundle Optimization Strategies
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Tree Shaking Optimization</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js - Enable tree shaking
module.exports = {
  experimental: {
    optimizePackageImports: [
      'lodash-es',
      '@mui/material',
      '@mui/icons-material',
      'lucide-react',
      'react-icons',
    ],
  },
  
  webpack: (config) => {
    // Ensure tree shaking works
    config.optimization.usedExports = true;
    config.optimization.sideEffects = false;
    
    return config;
  },
};

// Import only what you need
import { debounce } from 'lodash-es';
import { Button } from '@mui/material';
import { Search } from 'lucide-react';`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Dynamic Imports and Code Splitting</h3>
              <CodeBlock 
                language="javascript"
                code={`// Route-level code splitting (automatic in Next.js)
// pages/dashboard.js -> separate chunk

// Component-level code splitting
const LazyComponent = dynamic(() => import('./LazyComponent'));

// Conditional loading
const AdminPanel = dynamic(() => import('./AdminPanel'), {
  loading: () => <div>Loading admin panel...</div>,
});

function Dashboard({ user }) {
  return (
    <div>
      <h1>Dashboard</h1>
      {user.isAdmin && <AdminPanel />}
    </div>
  );
}

// Library code splitting
const loadChart = async () => {
  const { Chart } = await import('chart.js');
  return Chart;
};

// Feature-based splitting
const FeatureA = dynamic(() => import('../features/FeatureA'));
const FeatureB = dynamic(() => import('../features/FeatureB'));`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Bundle Splitting Configuration</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js
module.exports = {
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      // Custom chunk splitting
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          // Vendor libraries
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          
          // Common components
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5,
            reuseExistingChunk: true,
          },
          
          // Large libraries
          react: {
            test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/,
            name: 'react',
            chunks: 'all',
            priority: 20,
          },
          
          // UI libraries
          ui: {
            test: /[\\/]node_modules[\\/](@mui|antd|chakra-ui)[\\/]/,
            name: 'ui-libs',
            chunks: 'all',
            priority: 15,
          },
        },
      };
    }
    
    return config;
  },
};`}
              />
            </div>
          </div>
        </div>

        {/* Advanced Analysis Tools */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔧 Advanced Analysis Tools
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Custom Bundle Analysis Script</h3>
              <CodeBlock 
                language="javascript"
                code={`// scripts/analyze-bundle.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function analyzeBundles() {
  console.log('Building and analyzing bundles...');
  
  // Build the app
  execSync('npm run build', { stdio: 'inherit' });
  
  // Read build manifest
  const buildManifest = JSON.parse(
    fs.readFileSync('.next/build-manifest.json', 'utf8')
  );
  
  // Analyze bundle sizes
  const bundleStats = {};
  
  Object.entries(buildManifest.pages).forEach(([page, files]) => {
    const totalSize = files.reduce((acc, file) => {
      const filePath = path.join('.next', file);
      if (fs.existsSync(filePath)) {
        return acc + fs.statSync(filePath).size;
      }
      return acc;
    }, 0);
    
    bundleStats[page] = {
      files: files.length,
      totalSize: Math.round(totalSize / 1024), // KB
    };
  });
  
  // Generate report
  console.table(bundleStats);
  
  // Find largest bundles
  const sortedPages = Object.entries(bundleStats)
    .sort(([,a], [,b]) => b.totalSize - a.totalSize)
    .slice(0, 10);
  
  console.log('\n📊 Largest bundles:');
  sortedPages.forEach(([page, stats]) => {
    console.log(\`\${page}: \${stats.totalSize}KB\`);
  });
}

analyzeBundles();`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Bundle Size Monitoring</h3>
              <CodeBlock 
                language="yaml"
                code={`# .github/workflows/bundle-size.yml
name: Bundle Size Check

on:
  pull_request:
    branches: [main]

jobs:
  bundle-size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run build
      
      - name: Analyze bundle size
        uses: nextjs/bundle-analysis@v1
        with:
          token: \${{ secrets.GITHUB_TOKEN }}
          
      - name: Check bundle size limits
        run: |
          node scripts/check-bundle-limits.js`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Runtime Bundle Analysis</h3>
              <CodeBlock 
                language="javascript"
                code={`// utils/bundleAnalytics.js
export function trackBundleMetrics() {
  if (typeof window === 'undefined') return;
  
  // Measure bundle load times
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.name.includes('_next/static/chunks/')) {
        console.log(\`Chunk loaded: \${entry.name}\`);
        console.log(\`Load time: \${entry.duration}ms\`);
        
        // Send to analytics
        if (window.gtag) {
          window.gtag('event', 'bundle_chunk_loaded', {
            chunk_name: entry.name,
            load_time: entry.duration,
          });
        }
      }
    });
  });
  
  observer.observe({ entryTypes: ['resource'] });
}

// pages/_app.js
import { trackBundleMetrics } from '../utils/bundleAnalytics';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    trackBundleMetrics();
  }, []);
  
  return <Component {...pageProps} />;
}`}
              />
            </div>
          </div>
        </div>

        {/* Performance Budget */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Performance Budget Guidelines
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Recommended Bundle Sizes</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">First Load JS:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">{'< '}130KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Page JS:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">{'< '}50KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Shared JS:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">{'< '}80KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">CSS:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">{'<'} 20KB</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Monitoring Tools</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Next.js Bundle Analyzer:</strong> Visual bundle analysis</li>
                <li>• <strong>Lighthouse CI:</strong> Automated performance testing</li>
                <li>• <strong>Bundle Buddy:</strong> Webpack bundle analysis</li>
                <li>• <strong>Size Limit:</strong> Bundle size limits in CI</li>
                <li>• <strong>Bundlephobia:</strong> NPM package impact analysis</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Bundle Size Limits Configuration</h3>
            <CodeBlock 
              language="json"
              code={`// package.json
{
  "size-limit": [
    {
      "name": "First Load JS",
      "path": ".next/static/chunks/pages/_app-*.js",
      "limit": "130 KB"
    },
    {
      "name": "Home Page",
      "path": ".next/static/chunks/pages/index-*.js",
      "limit": "50 KB"
    }
  ],
  "scripts": {
    "size": "size-limit",
    "size:why": "size-limit --why"
  }
}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}