'use client';

import { useState, useEffect, useMemo } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'needs-improvement' | 'poor';
  threshold: { good: number; poor: number };
}

const bundleAnalysisExample = `// Bundle Analysis and Optimization
// next.config.js
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

/** @type {import('next').NextConfig} */
module.exports = {
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Bundle analyzer for production builds
    if (process.env.ANALYZE === 'true') {
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'server',
          openAnalyzer: true,
          // Generate stats file for CI/CD analysis
          generateStatsFile: true,
          statsFilename: 'bundle-stats.json'
        })
      );
    }

    // Optimize chunks for better caching
    config.optimization.splitChunks = {
      chunks: 'all',
      cacheGroups: {
        // Vendor chunk for third-party libraries
        vendor: {
          test: /[\\\\/]node_modules[\\\\/]/,
          name: 'vendors',
          chunks: 'all',
          priority: 10
        },
        // Common chunk for shared components
        common: {
          name: 'common',
          minChunks: 2,
          chunks: 'all',
          priority: 5,
          reuseExistingChunk: true
        },
        // UI library chunk
        ui: {
          test: /[\\\\/]node_modules[\\\\/](@mui|@chakra-ui|antd)[\\\\/]/,
          name: 'ui-library',
          chunks: 'all',
          priority: 15
        }
      }
    };

    // Tree shaking optimization
    config.optimization.usedExports = true;
    config.optimization.sideEffects = false;

    return config;
  },

  // Experimental features for performance
  experimental: {
    // Enable React Compiler
    reactCompiler: true,
    // Optimize package imports
    optimizePackageImports: ['lodash', 'date-fns', 'ramda'],
    // Turbo mode for faster builds
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js'
        }
      }
    }
  },

  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;"
  },

  // Compression
  compress: true,

  // Output optimization
  output: 'standalone',

  // Power pack for performance
  poweredByHeader: false,
  generateEtags: false
};

// Package.json scripts for analysis
{
  "scripts": {
    "analyze": "cross-env ANALYZE=true next build",
    "build:analyze": "npm run build && npm run analyze",
    "lighthouse": "lighthouse http://localhost:3000 --output=json --output-path=./lighthouse-report.json",
    "bundle-size": "npx bundlesize"
  },
  "bundlesize": [
    {
      "path": ".next/static/js/*.js",
      "maxSize": "250kb"
    },
    {
      "path": ".next/static/css/*.css",
      "maxSize": "50kb"
    }
  ]
}`;

const codeSplittingExample = `// Advanced Code Splitting Strategies
import { lazy, Suspense, ComponentType } from 'react';
import dynamic from 'next/dynamic';

// 1. Route-based code splitting (automatic with Next.js App Router)
// Each page in app/ directory is automatically code-split

// 2. Component-based code splitting
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div className="animate-pulse bg-gray-200 h-64 rounded" />,
  ssr: false // Disable SSR for client-only components
});

const AdminPanel = dynamic(() => import('./AdminPanel'), {
  loading: () => <div>Loading admin panel...</div>
});

// 3. Conditional loading based on user permissions
const ConditionalComponent = dynamic(
  () => import('./ConditionalComponent'),
  { ssr: false }
);

// 4. Advanced dynamic imports with error boundaries
interface DynamicComponentProps {
  shouldLoad: boolean;
  fallback?: ComponentType;
}

function DynamicLoader({ shouldLoad, fallback: Fallback }: DynamicComponentProps) {
  const [Component, setComponent] = useState<ComponentType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!shouldLoad) return;

    setLoading(true);
    setError(null);

    import('./ExpensiveComponent')
      .then((module) => {
        setComponent(() => module.default);
      })
      .catch((err) => {
        setError(err);
        console.error('Failed to load component:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [shouldLoad]);

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-32 rounded" />;
  }

  if (error) {
    return Fallback ? <Fallback /> : (
      <div className="text-red-600">Failed to load component</div>
    );
  }

  return Component ? <Component /> : null;
}

// 5. Preloading strategies
class ComponentPreloader {
  private static preloadedComponents = new Set<string>();

  static preload(componentPath: string): Promise<any> {
    if (this.preloadedComponents.has(componentPath)) {
      return Promise.resolve();
    }

    this.preloadedComponents.add(componentPath);
    
    // Preload on user interaction or route prefetch
    return import(componentPath).catch((error) => {
      this.preloadedComponents.delete(componentPath);
      throw error;
    });
  }

  // Preload on hover
  static onHover(componentPath: string) {
    return {
      onMouseEnter: () => this.preload(componentPath),
      onFocus: () => this.preload(componentPath)
    };
  }
}

// 6. Intersection Observer for lazy loading
function LazySection({ children, threshold = 0.1 }: {
  children: React.ReactNode;
  threshold?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [ref, setRef] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(ref);
        }
      },
      { threshold }
    );

    observer.observe(ref);

    return () => observer.disconnect();
  }, [ref, threshold]);

  return (
    <div ref={setRef}>
      {isVisible ? children : (
        <div className="h-64 bg-gray-100 animate-pulse rounded" />
      )}
    </div>
  );
}

// Usage examples
export default function OptimizedPage() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');

  return (
    <div>
      {/* Route-level component */}
      <Suspense fallback={<div>Loading...</div>}>
        <HeavyChart data={chartData} />
      </Suspense>

      {/* Conditional loading */}
      {userRole === 'admin' && (
        <Suspense fallback={<div>Loading admin panel...</div>}>
          <AdminPanel />
        </Suspense>
      )}

      {/* Intersection observer lazy loading */}
      <LazySection>
        <DynamicLoader shouldLoad={showAdmin} />
      </LazySection>

      {/* Preload on hover */}
      <button
        {...ComponentPreloader.onHover('./ExpensiveModal')}
        onClick={() => setShowAdmin(true)}
      >
        Show Admin Panel
      </button>
    </div>
  );
}`;

const preloadingExample = `// Advanced Preloading and Prefetching Strategies
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// 1. Intelligent Link Prefetching
interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  prefetchStrategy?: 'hover' | 'viewport' | 'immediate' | 'none';
  priority?: boolean;
}

function SmartLink({ 
  href, 
  children, 
  prefetchStrategy = 'hover',
  priority = false 
}: SmartLinkProps) {
  const [shouldPrefetch, setShouldPrefetch] = useState(priority);
  const router = useRouter();

  useEffect(() => {
    if (prefetchStrategy === 'immediate') {
      setShouldPrefetch(true);
    }
  }, [prefetchStrategy]);

  const handleMouseEnter = () => {
    if (prefetchStrategy === 'hover') {
      setShouldPrefetch(true);
      // Prefetch the route
      router.prefetch(href);
    }
  };

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    if (entries[0].isIntersecting && prefetchStrategy === 'viewport') {
      setShouldPrefetch(true);
      router.prefetch(href);
    }
  };

  useEffect(() => {
    if (prefetchStrategy !== 'viewport') return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1
    });

    const linkElement = document.querySelector(\`[href="\${href}"]\`);
    if (linkElement) {
      observer.observe(linkElement);
    }

    return () => observer.disconnect();
  }, [href, prefetchStrategy]);

  return (
    <Link 
      href={href} 
      prefetch={shouldPrefetch}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </Link>
  );
}

// 2. Resource Preloading
class ResourcePreloader {
  private static preloadedResources = new Set<string>();

  // Preload critical resources
  static preloadCriticalResources() {
    const criticalResources = [
      '/api/user/profile',
      '/api/dashboard/stats',
      '/fonts/inter-var.woff2'
    ];

    criticalResources.forEach(resource => {
      this.preloadResource(resource);
    });
  }

  // Generic resource preloader
  static preloadResource(url: string, type: 'fetch' | 'image' | 'font' = 'fetch') {
    if (this.preloadedResources.has(url)) return;

    this.preloadedResources.add(url);

    switch (type) {
      case 'fetch':
        fetch(url, { 
          method: 'GET',
          headers: { 'Cache-Control': 'max-age=3600' }
        }).catch(console.error);
        break;
      
      case 'image':
        const img = new Image();
        img.src = url;
        break;
      
      case 'font':
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = url;
        link.as = 'font';
        link.type = 'font/woff2';
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
        break;
    }
  }

  // Preload based on user behavior
  static preloadBasedOnBehavior(userActions: string[]) {
    const behaviorMap: Record<string, string[]> = {
      'viewed_product': ['/api/recommendations', '/api/reviews'],
      'added_to_cart': ['/api/checkout/shipping', '/api/payment/methods'],
      'started_checkout': ['/api/payment/process', '/api/order/create']
    };

    userActions.forEach(action => {
      const resources = behaviorMap[action] || [];
      resources.forEach(resource => this.preloadResource(resource));
    });
  }
}

// 3. Service Worker for Advanced Caching
const serviceWorkerCode = \`
// sw.js - Service Worker for advanced caching
const CACHE_NAME = 'nextjs-app-v1';
const STATIC_CACHE = 'static-v1';
const DYNAMIC_CACHE = 'dynamic-v1';

// Cache strategies
const CACHE_STRATEGIES = {
  CACHE_FIRST: 'cache-first',
  NETWORK_FIRST: 'network-first',
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate'
};

// Route-based caching rules
const CACHING_RULES = [
  {
    pattern: /\\/_next\\/static\\//,
    strategy: CACHE_STRATEGIES.CACHE_FIRST,
    cacheName: STATIC_CACHE,
    maxAge: 365 * 24 * 60 * 60 // 1 year
  },
  {
    pattern: /\\/api\\/data\\//,
    strategy: CACHE_STRATEGIES.STALE_WHILE_REVALIDATE,
    cacheName: DYNAMIC_CACHE,
    maxAge: 5 * 60 // 5 minutes
  },
  {
    pattern: /\\/api\\/user\\//,
    strategy: CACHE_STRATEGIES.NETWORK_FIRST,
    cacheName: DYNAMIC_CACHE,
    maxAge: 60 // 1 minute
  }
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll([
        '/',
        '/offline',
        '/_next/static/css/app.css',
        '/_next/static/js/app.js'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const rule = CACHING_RULES.find(r => r.pattern.test(request.url));
  
  if (!rule) return;
  
  event.respondWith(
    handleRequest(request, rule)
  );
});

async function handleRequest(request, rule) {
  const cache = await caches.open(rule.cacheName);
  
  switch (rule.strategy) {
    case CACHE_STRATEGIES.CACHE_FIRST:
      return cacheFirst(request, cache);
    
    case CACHE_STRATEGIES.NETWORK_FIRST:
      return networkFirst(request, cache, rule.maxAge);
    
    case CACHE_STRATEGIES.STALE_WHILE_REVALIDATE:
      return staleWhileRevalidate(request, cache, rule.maxAge);
    
    default:
      return fetch(request);
  }
}
\`;

// 4. React Hook for Performance Monitoring
function usePerformanceMonitoring() {
  const [metrics, setMetrics] = useState<PerformanceEntry[]>([]);

  useEffect(() => {
    // Monitor Core Web Vitals
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      setMetrics(prev => [...prev, ...entries]);
      
      entries.forEach(entry => {
        // Log to analytics
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.startTime);
        }
        if (entry.entryType === 'first-input') {
          console.log('FID:', entry.processingStart - entry.startTime);
        }
      });
    });

    observer.observe({ entryTypes: [
      'largest-contentful-paint',
      'first-input',
      'layout-shift',
      'navigation',
      'resource'
    ]});

    return () => observer.disconnect();
  }, []);

  return metrics;
}

// Usage in App
export default function App() {
  const performanceMetrics = usePerformanceMonitoring();

  useEffect(() => {
    // Preload critical resources on app start
    ResourcePreloader.preloadCriticalResources();
    
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  }, []);

  return (
    <div>
      <SmartLink href="/dashboard" prefetchStrategy="hover">
        Go to Dashboard
      </SmartLink>
      
      <SmartLink href="/profile" prefetchStrategy="viewport">
        View Profile
      </SmartLink>
    </div>
  );
}`;

const coreWebVitalsExample = `// Core Web Vitals Optimization
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

// 1. Web Vitals Monitoring
class WebVitalsMonitor {
  private static metrics: Record<string, number> = {};
  
  static init() {
    // Largest Contentful Paint (LCP)
    getLCP((metric) => {
      this.metrics.lcp = metric.value;
      this.sendToAnalytics('LCP', metric.value);
      
      if (metric.value > 2500) {
        console.warn('Poor LCP detected:', metric.value);
        this.optimizeLCP();
      }
    });
    
    // First Input Delay (FID)
    getFID((metric) => {
      this.metrics.fid = metric.value;
      this.sendToAnalytics('FID', metric.value);
      
      if (metric.value > 100) {
        console.warn('Poor FID detected:', metric.value);
        this.optimizeFID();
      }
    });
    
    // Cumulative Layout Shift (CLS)
    getCLS((metric) => {
      this.metrics.cls = metric.value;
      this.sendToAnalytics('CLS', metric.value);
      
      if (metric.value > 0.1) {
        console.warn('Poor CLS detected:', metric.value);
        this.optimizeCLS();
      }
    });
    
    // First Contentful Paint (FCP)
    getFCP((metric) => {
      this.metrics.fcp = metric.value;
      this.sendToAnalytics('FCP', metric.value);
    });
    
    // Time to First Byte (TTFB)
    getTTFB((metric) => {
      this.metrics.ttfb = metric.value;
      this.sendToAnalytics('TTFB', metric.value);
    });
  }
  
  private static sendToAnalytics(metric: string, value: number) {
    // Send to your analytics service
    if (typeof gtag !== 'undefined') {
      gtag('event', metric, {
        custom_parameter_1: value,
        custom_parameter_2: 'web_vitals'
      });
    }
  }
  
  // LCP Optimization strategies
  private static optimizeLCP() {
    // 1. Preload critical resources
    const criticalImages = document.querySelectorAll('img[data-critical="true"]');
    criticalImages.forEach(img => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = img.getAttribute('src') || '';
      link.as = 'image';
      document.head.appendChild(link);
    });
    
    // 2. Optimize images
    this.optimizeImages();
  }
  
  // FID Optimization strategies
  private static optimizeFID() {
    // 1. Break up long tasks
    this.breakUpLongTasks();
    
    // 2. Use web workers for heavy computations
    this.offloadToWebWorkers();
  }
  
  // CLS Optimization strategies
  private static optimizeCLS() {
    // 1. Set dimensions for images and videos
    this.setMediaDimensions();
    
    // 2. Reserve space for dynamic content
    this.reserveSpaceForDynamicContent();
  }
  
  private static optimizeImages() {
    const images = document.querySelectorAll('img:not([data-optimized])');
    images.forEach(img => {
      // Add loading="lazy" for below-the-fold images
      if (!img.hasAttribute('loading')) {
        const rect = img.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
          img.setAttribute('loading', 'lazy');
        }
      }
      
      // Mark as optimized
      img.setAttribute('data-optimized', 'true');
    });
  }
  
  private static breakUpLongTasks() {
    // Use scheduler.postTask or setTimeout for task scheduling
    const scheduler = (window as any).scheduler;
    
    if (scheduler && scheduler.postTask) {
      // Use Scheduler API when available
      const breakUpTask = (task: Function) => {
        scheduler.postTask(task, { priority: 'user-blocking' });
      };
    } else {
      // Fallback to setTimeout
      const breakUpTask = (task: Function) => {
        setTimeout(task, 0);
      };
    }
  }
  
  private static offloadToWebWorkers() {
    // Create web worker for heavy computations
    const worker = new Worker('/workers/heavy-computation.js');
    
    worker.postMessage({ type: 'HEAVY_TASK', data: {} });
    
    worker.onmessage = (event) => {
      // Handle worker response without blocking main thread
      console.log('Worker completed:', event.data);
    };
  }
  
  private static setMediaDimensions() {
    const media = document.querySelectorAll('img, video');
    media.forEach(element => {
      if (!element.hasAttribute('width') || !element.hasAttribute('height')) {
        // Set aspect ratio to prevent layout shift
        (element as HTMLElement).style.aspectRatio = '16 / 9';
      }
    });
  }
  
  private static reserveSpaceForDynamicContent() {
    const dynamicContainers = document.querySelectorAll('[data-dynamic]');
    dynamicContainers.forEach(container => {
      // Set minimum height to prevent layout shift
      (container as HTMLElement).style.minHeight = '200px';
    });
  }
  
  static getMetrics() {
    return this.metrics;
  }
}

// 2. Performance Budget Monitoring
class PerformanceBudget {
  private static budgets = {
    lcp: 2500, // 2.5 seconds
    fid: 100,  // 100 milliseconds
    cls: 0.1,  // 0.1
    fcp: 1800, // 1.8 seconds
    ttfb: 800, // 800 milliseconds
    bundleSize: 250000, // 250KB
    imageSize: 500000   // 500KB
  };
  
  static checkBudgets() {
    const metrics = WebVitalsMonitor.getMetrics();
    const violations: string[] = [];
    
    Object.entries(this.budgets).forEach(([metric, budget]) => {
      const value = metrics[metric];
      if (value && value > budget) {
        violations.push(\`\${metric.toUpperCase()}: \${value} exceeds budget of \${budget}\`);
      }
    });
    
    if (violations.length > 0) {
      console.warn('Performance budget violations:', violations);
      this.reportViolations(violations);
    }
    
    return violations;
  }
  
  private static reportViolations(violations: string[]) {
    // Report to monitoring service
    fetch('/api/performance/violations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ violations, timestamp: Date.now() })
    }).catch(console.error);
  }
}

// 3. React Component for Performance Monitoring
function PerformanceMonitor({ children }: { children: React.ReactNode }) {
  const [vitals, setVitals] = useState<Record<string, number>>({});
  const [budgetViolations, setBudgetViolations] = useState<string[]>([]);
  
  useEffect(() => {
    WebVitalsMonitor.init();
    
    // Check performance budget every 30 seconds
    const interval = setInterval(() => {
      const violations = PerformanceBudget.checkBudgets();
      setBudgetViolations(violations);
      setVitals(WebVitalsMonitor.getMetrics());
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <>
      {children}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded text-xs">
          <div>LCP: {vitals.lcp?.toFixed(0)}ms</div>
          <div>FID: {vitals.fid?.toFixed(0)}ms</div>
          <div>CLS: {vitals.cls?.toFixed(3)}</div>
          {budgetViolations.length > 0 && (
            <div className="text-red-400 mt-2">
              Budget violations: {budgetViolations.length}
            </div>
          )}
        </div>
      )}
    </>
  );
}

// Initialize monitoring
if (typeof window !== 'undefined') {
  WebVitalsMonitor.init();
}`;

export default function PerformanceOptimizationPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([
    {
      name: 'Largest Contentful Paint (LCP)',
      value: 1.8,
      unit: 's',
      status: 'good',
      threshold: { good: 2.5, poor: 4.0 }
    },
    {
      name: 'First Input Delay (FID)',
      value: 45,
      unit: 'ms',
      status: 'good',
      threshold: { good: 100, poor: 300 }
    },
    {
      name: 'Cumulative Layout Shift (CLS)',
      value: 0.08,
      unit: '',
      status: 'good',
      threshold: { good: 0.1, poor: 0.25 }
    },
    {
      name: 'First Contentful Paint (FCP)',
      value: 1.2,
      unit: 's',
      status: 'good',
      threshold: { good: 1.8, poor: 3.0 }
    },
    {
      name: 'Time to First Byte (TTFB)',
      value: 650,
      unit: 'ms',
      status: 'needs-improvement',
      threshold: { good: 800, poor: 1800 }
    },
    {
      name: 'Bundle Size',
      value: 245,
      unit: 'KB',
      status: 'good',
      threshold: { good: 250, poor: 500 }
    }
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'bundle-analysis', label: 'Bundle Analysis' },
    { id: 'code-splitting', label: 'Code Splitting' },
    { id: 'preloading', label: 'Preloading' },
    { id: 'core-web-vitals', label: 'Core Web Vitals' },
    { id: 'metrics', label: 'Performance Metrics' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'needs-improvement': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'poor': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return '🟢';
      case 'needs-improvement': return '🟡';
      case 'poor': return '🔴';
      default: return '⚪';
    }
  };

  const runPerformanceAudit = () => {
    // Simulate running a performance audit
    setPerformanceMetrics(prev => prev.map(metric => {
      const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
      const newValue = Math.max(0, metric.value * (1 + variation));
      
      let status: 'good' | 'needs-improvement' | 'poor' = 'good';
      if (newValue > metric.threshold.poor) {
        status = 'poor';
      } else if (newValue > metric.threshold.good) {
        status = 'needs-improvement';
      }
      
      return { ...metric, value: newValue, status };
    }));
  };

  const optimizationScore = useMemo(() => {
    const goodMetrics = performanceMetrics.filter(m => m.status === 'good').length;
    return Math.round((goodMetrics / performanceMetrics.length) * 100);
  }, [performanceMetrics]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Advanced Performance Optimization
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Bundle analysis, code splitting strategies, preloading, prefetching, and Core Web Vitals optimization.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                selectedTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Performance Optimization Framework
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📦</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Bundle Analysis</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Analyze and optimize bundle sizes</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">✂️</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Code Splitting</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Smart component and route splitting</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Preloading</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Intelligent resource preloading</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Web Vitals</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Core Web Vitals optimization</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Performance Benefits</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Faster page load times</li>
                <li>• Improved user experience</li>
                <li>• Better SEO rankings</li>
                <li>• Reduced bounce rates</li>
                <li>• Lower server costs</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Optimization Areas</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• JavaScript bundle size</li>
                <li>• Image optimization</li>
                <li>• CSS delivery</li>
                <li>• Font loading</li>
                <li>• Third-party scripts</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monitoring Tools</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Lighthouse audits</li>
                <li>• Web Vitals monitoring</li>
                <li>• Bundle analyzer</li>
                <li>• Performance budgets</li>
                <li>• Real User Monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'bundle-analysis' && (
        <div className="space-y-6">
          <CodeBlock
            code={bundleAnalysisExample}
            language="javascript"
            title="Bundle Analysis and Optimization"
          />
        </div>
      )}

      {selectedTab === 'code-splitting' && (
        <div className="space-y-6">
          <CodeBlock
            code={codeSplittingExample}
            language="typescript"
            title="Advanced Code Splitting Strategies"
          />
        </div>
      )}

      {selectedTab === 'preloading' && (
        <div className="space-y-6">
          <CodeBlock
            code={preloadingExample}
            language="typescript"
            title="Advanced Preloading and Prefetching"
          />
        </div>
      )}

      {selectedTab === 'core-web-vitals' && (
        <div className="space-y-6">
          <CodeBlock
            code={coreWebVitalsExample}
            language="typescript"
            title="Core Web Vitals Optimization"
          />
        </div>
      )}

      {selectedTab === 'metrics' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Performance Metrics
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Optimization Score: <span className="font-bold text-2xl text-blue-600 dark:text-blue-400">{optimizationScore}%</span>
                </p>
              </div>
              <button
                onClick={runPerformanceAudit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Run Audit
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getStatusIcon(metric.status)}</span>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {metric.name}
                      </h4>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(metric.status)}`}>
                      {metric.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {metric.value.toFixed(metric.unit === '' ? 3 : metric.unit === 'ms' ? 0 : 1)}{metric.unit}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Good: ≤ {metric.threshold.good}{metric.unit} • Poor: {`>`} {metric.threshold.poor}{metric.unit}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h4 className="font-medium text-gray-900 dark:text-white mb-4">Performance Recommendations</h4>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {performanceMetrics.filter(m => m.status !== 'good').map((metric, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <span className="text-yellow-500 mt-0.5">⚠️</span>
                    <span>
                      Improve {metric.name}: Consider optimizing to get below {metric.threshold.good}{metric.unit}
                    </span>
                  </div>
                ))}
                {performanceMetrics.every(m => m.status === 'good') && (
                  <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <span>✅</span>
                    <span>All metrics are performing well!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}