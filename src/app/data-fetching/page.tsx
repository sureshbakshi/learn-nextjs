import { Suspense } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import SSRExample from '@/components/examples/SSRExample';
import ISRExample from '@/components/examples/ISRExample';
import SSGExample from '@/components/examples/SSGExample';
import CacheExample from '@/components/examples/CacheExample';

export const metadata = {
  title: 'Data Fetching & Caching | Next.js Learning',
  description: 'Master different data fetching patterns including SSR, ISR, SSG, and caching strategies in Next.js',
};

export default function DataFetchingPage() {
  const ssrCode = `// SSR - Server-Side Rendering (no cache)
export default async function SSRPage() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Always fetch fresh data
  });
  const data = await res.json();
  
  return (
    <div>
      <h1>Fresh Data (SSR)</h1>
      <p>Fetched at: {new Date().toISOString()}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`;

  const isrCode = `// ISR - Incremental Static Regeneration
export default async function ISRPage() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 } // Revalidate every 60 seconds
  });
  const data = await res.json();
  
  return (
    <div>
      <h1>Cached Data (ISR)</h1>
      <p>Data is cached and revalidated every 60 seconds</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`;

  const ssgCode = `// SSG - Static Site Generation (build time)
export default async function SSGPage() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache' // Cache indefinitely
  });
  const data = await res.json();
  
  return (
    <div>
      <h1>Static Data (SSG)</h1>
      <p>Data fetched at build time</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`;

  const revalidateCode = `// On-demand revalidation from API route
// app/api/revalidate/route.js
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(request: NextRequest) {
  const { path, tag } = await request.json();
  
  try {
    if (path) {
      revalidatePath(path);
    }
    
    if (tag) {
      revalidateTag(tag);
    }
    
    return NextResponse.json({ 
      message: 'Revalidation successful',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Error revalidating', error: error.message },
      { status: 500 }
    );
  }
}`;

  const cacheStrategies = `// Different caching strategies

// 1. No caching (SSR)
const res1 = await fetch(url, { cache: 'no-store' });

// 2. Cache with revalidation (ISR)
const res2 = await fetch(url, { next: { revalidate: 3600 } });

// 3. Cache forever (SSG)
const res3 = await fetch(url, { cache: 'force-cache' });

// 4. Cache with tags (for targeted revalidation)
const res4 = await fetch(url, { 
  next: { 
    revalidate: 60,
    tags: ['posts', 'user-data']
  }
});

// 5. Cache with custom headers
const res5 = await fetch(url, {
  headers: {
    'Authorization': 'Bearer ' + token
  },
  next: { revalidate: 300 }
});`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Data Fetching & Caching
        </h1>
        
        <div className="prose prose-lg dark:prose-invert mb-8">
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Next.js App Router provides powerful data fetching capabilities with built-in caching. 
            Learn how to implement SSR, ISR, SSG, and custom caching strategies.
          </p>
        </div>

        {/* Overview */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
            Data Fetching Strategies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-200 dark:border-blue-700">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🔄 SSR (Server-Side Rendering)
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Fresh data on every request. Use <code>cache: 'no-store'</code>
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-200 dark:border-blue-700">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                ⏱️ ISR (Incremental Static Regeneration)
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Cached with periodic revalidation. Use <code>revalidate: seconds</code>
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-200 dark:border-blue-700">
              <h3 className="font-semibant text-blue-700 dark:text-blue-300 mb-2">
                💾 SSG (Static Site Generation)
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                Cached at build time. Use <code>cache: 'force-cache'</code>
              </p>
            </div>
          </div>
        </div>

        {/* SSR Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            SSR - Server-Side Rendering
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Data is fetched on every request. Perfect for real-time data that changes frequently.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={ssrCode}
                title="SSR Implementation"
                language="jsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live SSR Example:
              </h3>
              <Suspense fallback={<div className="text-gray-500">Fetching fresh data...</div>}>
                <SSRExample />
              </Suspense>
            </div>
          </div>
        </section>

        {/* ISR Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ISR - Incremental Static Regeneration
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Data is cached and revalidated in the background. Provides a balance between performance and freshness.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={isrCode}
                title="ISR Implementation"
                language="jsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live ISR Example:
              </h3>
              <Suspense fallback={<div className="text-gray-500">Loading cached data...</div>}>
                <ISRExample />
              </Suspense>
            </div>
          </div>
        </section>

        {/* SSG Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            SSG - Static Site Generation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Data is fetched at build time and cached indefinitely. Best for content that rarely changes.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={ssgCode}
                title="SSG Implementation"
                language="jsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live SSG Example:
              </h3>
              <Suspense fallback={<div className="text-gray-500">Loading static data...</div>}>
                <SSGExample />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Cache Strategies */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Advanced Caching Strategies
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Explore different caching options and when to use each strategy.
          </p>
          
          <CodeBlock 
            code={cacheStrategies}
            title="Caching Options"
            language="javascript"
          />
          
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Interactive Cache Example:
            </h3>
            <CacheExample />
          </div>
        </section>

        {/* On-demand Revalidation */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            On-demand Revalidation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Trigger cache revalidation manually using API routes. Perfect for CMS updates or admin actions.
          </p>
          
          <CodeBlock 
            code={revalidateCode}
            title="Revalidation API Route"
            language="typescript"
          />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            🎯 Best Practices
          </h2>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
            <ul className="space-y-3 text-green-800 dark:text-green-200">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use ISR for most dynamic content (balance of performance and freshness)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use SSG for static content that rarely changes</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use SSR only when you need real-time data on every request</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Implement cache tags for granular revalidation control</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Handle fetch errors gracefully with fallback data</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Common Pitfalls */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ⚠️ Common Pitfalls
          </h2>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
            <ul className="space-y-3 text-red-800 dark:text-red-200">
              <li className="flex items-start">
                <span className="text-red-600 mr-2">❌</span>
                <span>Mixing <code>cache: 'no-store'</code> with <code>revalidate</code> (mutually exclusive)</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">❌</span>
                <span>Not handling fetch errors, causing build failures</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">❌</span>
                <span>Using SSR for data that could be cached (performance impact)</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">❌</span>
                <span>Forgetting to set appropriate revalidation times</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">❌</span>
                <span>Not considering time zone differences in revalidation schedules</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <a 
            href="/server-client-components" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Server vs Client Components
          </a>
          <a 
            href="/streaming-suspense" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Next: Streaming & Suspense →
          </a>
        </div>
      </div>
    </div>
  );
}