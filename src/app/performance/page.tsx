import { Metadata } from 'next';
import LearningCard from '@/components/ui/LearningCard';
import CodeBlock from '@/components/ui/CodeBlock';

export const metadata: Metadata = {
  title: 'Performance Optimization - Next.js Advanced Learning',
  description: 'Learn performance optimization techniques in Next.js including caching, lazy loading, and bundle optimization.',
};

export default function PerformancePage() {
  const imageLazyCode = `// Image Optimization
import Image from 'next/image';

export default function OptimizedImages() {
  return (
    <div>
      {/* Automatic optimization with lazy loading */}
      <Image
        src="/hero-image.jpg"
        alt="Hero image"
        width={800}
        height={400}
        priority // Load immediately for above-fold images
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
      />
      
      {/* Lazy loaded images */}
      <Image
        src="/gallery-image.jpg"
        alt="Gallery image"
        width={400}
        height={300}
        loading="lazy" // Default behavior
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}`;

  const dynamicImportCode = `// Dynamic Imports for Code Splitting
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Lazy load heavy components
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading chart...</div>,
  ssr: false // Disable SSR for client-only components
});

const ConditionalComponent = dynamic(
  () => import('./ConditionalComponent'),
  { ssr: false }
);

export default function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  
  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Load chart only when needed */}
      {showChart && (
        <Suspense fallback={<div>Loading...</div>}>
          <HeavyChart />
        </Suspense>
      )}
      
      <button onClick={() => setShowChart(true)}>
        Load Chart
      </button>
    </div>
  );
}`;

  const cachingCode = `// Advanced Caching Strategies

// 1. Static Generation with ISR
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json());
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Post({ params }) {
  // This will be cached and revalidated every hour
  const post = await fetch(\`https://api.example.com/posts/\${params.slug}\`, {
    next: { revalidate: 3600 } // 1 hour
  }).then(res => res.json());
  
  return <PostComponent post={post} />;
}

// 2. Request Memoization
import { cache } from 'react';

const getUser = cache(async (id: string) => {
  const user = await fetch(\`/api/users/\${id}\`);
  return user.json();
});

// Multiple calls to getUser with same ID will be deduplicated
export default async function UserProfile({ userId }) {
  const user = await getUser(userId);
  const userPosts = await getUserPosts(userId);
  
  return (
    <div>
      <h1>{user.name}</h1>
      <UserPosts posts={userPosts} />
    </div>
  );
}

// 3. Data Cache with tags
export async function getPosts() {
  const posts = await fetch('https://api.example.com/posts', {
    next: { 
      revalidate: 3600,
      tags: ['posts'] // Tag for selective revalidation
    }
  });
  return posts.json();
}

// Revalidate specific cache tags
export async function revalidatePosts() {
  'use server';
  revalidateTag('posts');
}`;

  const bundleOptimizationCode = `// Bundle Optimization Techniques

// 1. Tree Shaking - Import only what you need
import { debounce } from 'lodash/debounce'; // ✅ Good
import _ from 'lodash'; // ❌ Bad - imports entire library

// 2. Conditional Polyfills
if (typeof window !== 'undefined' && !window.IntersectionObserver) {
  import('intersection-observer'); // Load polyfill only when needed
}

// 3. Webpack Bundle Analyzer
// next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  experimental: {
    optimizeCss: true, // Optimize CSS
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
});

// 4. Route-based code splitting (automatic in Next.js)
// Each page is automatically split into separate bundles

// 5. Component-level splitting
const LazyModal = lazy(() => 
  import('./Modal').then(module => ({ default: module.Modal }))
);

// 6. Preload critical resources
export default function Layout({ children }) {
  return (
    <>
      <Head>
        <link rel="preload" href="/critical.css" as="style" />
        <link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="prefetch" href="/api/user" /> {/* Prefetch API calls */}
      </Head>
      {children}
    </>
  );
}`;

  const performanceMonitoringCode = `// Performance Monitoring

// 1. Web Vitals Measurement
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to your analytics service
  console.log(metric);
}

// Measure Core Web Vitals
getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);

// 2. Custom Performance Marks
function measureComponentRender() {
  performance.mark('component-start');
  
  // Component rendering logic
  
  performance.mark('component-end');
  performance.measure('component-render', 'component-start', 'component-end');
  
  const measure = performance.getEntriesByName('component-render')[0];
  console.log(\`Component rendered in \${measure.duration}ms\`);
}

// 3. React Profiler
import { Profiler } from 'react';

function onRenderCallback(id, phase, actualDuration, baseDuration, startTime, commitTime) {
  // Log performance data
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
  });
}

export default function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <MainComponent />
    </Profiler>
  );
}

// 4. Lighthouse CI Integration
// .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli@0.12.x
          lhci autorun`;

  const memoryOptimizationCode = `// Memory Optimization Techniques

// 1. Cleanup Effects
import { useEffect, useRef } from 'react';

function Component() {
  const intervalRef = useRef();
  
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      // Some periodic task
    }, 1000);
    
    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  
  return <div>Component</div>;
}

// 2. Avoid Memory Leaks in Event Listeners
function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    
    window.addEventListener('resize', updateSize);
    updateSize();
    
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  
  return size;
}

// 3. Optimize Large Lists with Virtualization
import { FixedSizeList as List } from 'react-window';

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  );
  
  return (
    <List
      height={600}
      itemCount={items.length}
      itemSize={50}
      width={300}
    >
      {Row}
    </List>
  );
}

// 4. Memoization for Expensive Calculations
import { useMemo, useCallback } from 'react';

function ExpensiveComponent({ data, filter }) {
  const filteredData = useMemo(() => {
    return data.filter(item => item.category === filter);
  }, [data, filter]);
  
  const handleClick = useCallback((id) => {
    // Handle click logic
  }, []);
  
  return (
    <div>
      {filteredData.map(item => (
        <Item key={item.id} item={item} onClick={handleClick} />
      ))}
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Performance Optimization</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Learn advanced performance optimization techniques for Next.js applications including caching, lazy loading, and bundle optimization.
        </p>
      </div>

      <div className="grid gap-8">
        <LearningCard
          title="Image & Asset Optimization"
          description="Optimize images and assets for better performance and user experience."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Automatic image optimization with next/image</li>
              <li>Lazy loading for below-fold content</li>
              <li>WebP/AVIF format conversion</li>
              <li>Responsive images with sizes attribute</li>
              <li>Blur placeholders for better UX</li>
            </ul>
            <CodeBlock code={imageLazyCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Code Splitting & Dynamic Imports"
          description="Split your code into smaller chunks and load them on demand."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Benefits:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Smaller initial bundle size</li>
              <li>Faster page load times</li>
              <li>Load components only when needed</li>
              <li>Better caching strategies</li>
            </ul>
            <CodeBlock code={dynamicImportCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Advanced Caching Strategies"
          description="Implement sophisticated caching mechanisms for optimal performance."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Caching Types:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Static Generation with ISR</li>
              <li>Request deduplication with React cache</li>
              <li>Tagged cache invalidation</li>
              <li>CDN caching strategies</li>
            </ul>
            <CodeBlock code={cachingCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Bundle Optimization"
          description="Optimize your JavaScript bundles for smaller sizes and faster loading."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Optimization Techniques:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Tree shaking for unused code elimination</li>
              <li>Route-based code splitting</li>
              <li>Component-level lazy loading</li>
              <li>Conditional polyfills</li>
              <li>Bundle analysis and monitoring</li>
            </ul>
            <CodeBlock code={bundleOptimizationCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Performance Monitoring"
          description="Monitor and measure your application's performance in production."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Monitoring Tools:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Core Web Vitals measurement</li>
              <li>Custom performance marks</li>
              <li>React Profiler for component analysis</li>
              <li>Lighthouse CI integration</li>
              <li>Real User Monitoring (RUM)</li>
            </ul>
            <CodeBlock code={performanceMonitoringCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Memory Optimization"
          description="Prevent memory leaks and optimize memory usage in your React components."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Best Practices:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Proper cleanup of effects and listeners</li>
              <li>Virtualization for large lists</li>
              <li>Memoization for expensive calculations</li>
              <li>Avoiding unnecessary re-renders</li>
              <li>Garbage collection optimization</li>
            </ul>
            <CodeBlock code={memoryOptimizationCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Performance Checklist"
          description="Essential performance optimization checklist for production apps."
        >
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Performance Checklist:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-green-700 dark:text-green-300">
                <li>Optimize images with next/image</li>
                <li>Implement proper caching strategies</li>
                <li>Use dynamic imports for code splitting</li>
                <li>Monitor Core Web Vitals</li>
                <li>Minimize bundle size with tree shaking</li>
                <li>Implement lazy loading for non-critical content</li>
                <li>Use React.memo for expensive components</li>
                <li>Optimize fonts with next/font</li>
                <li>Implement proper error boundaries</li>
                <li>Use Lighthouse for performance audits</li>
              </ul>
            </div>
          </div>
        </LearningCard>
      </div>
    </div>
  );
}