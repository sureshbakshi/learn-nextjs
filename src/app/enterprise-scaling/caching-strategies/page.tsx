import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function CachingStrategiesPage() {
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
            Advanced Caching Strategies
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master the four types of caching in Next.js: Request Memoization, Data Cache, Full Route Cache, and Router Cache.
          </p>
        </div>

        {/* Caching Architecture Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🏠 Next.js Caching Architecture
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">1. Request Memoization</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                Deduplicates identical requests during a single render pass.
              </p>
              <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                <li>• Automatic for fetch() requests</li>
                <li>• Same URL + options = single request</li>
                <li>• Resets after render completes</li>
                <li>• React-level optimization</li>
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">2. Data Cache</h3>
              <p className="text-sm text-green-700 dark:text-green-300 mb-2">
                Persistent cache across requests and deployments.
              </p>
              <ul className="text-xs text-green-600 dark:text-green-400 space-y-1">
                <li>• Controlled by cache options</li>
                <li>• Survives server restarts</li>
                <li>• Can be revalidated on-demand</li>
                <li>• Server-side only</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">3. Full Route Cache</h3>
              <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">
                Caches rendered routes at build time or first request.
              </p>
              <ul className="text-xs text-purple-600 dark:text-purple-400 space-y-1">
                <li>• Static and dynamic routes</li>
                <li>• Reduces server load</li>
                <li>• Invalidated by revalidation</li>
                <li>• Build-time optimization</li>
              </ul>
            </div>
            
            <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">4. Router Cache</h3>
              <p className="text-sm text-orange-700 dark:text-orange-300 mb-2">
                Client-side cache for visited routes.
              </p>
              <ul className="text-xs text-orange-600 dark:text-orange-400 space-y-1">
                <li>• Prefetched routes</li>
                <li>• Instant navigation</li>
                <li>• Configurable duration</li>
                <li>• Client-side only</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Request Memoization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Request Memoization
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Automatic Deduplication</h3>
          <CodeBlock 
            language="tsx"
            code={`// This will only make ONE request, even though fetch is called multiple times
export default async function Page() {
  // All these calls are deduplicated automatically
  const user1 = await fetch('https://api.example.com/user/1');
  const user2 = await fetch('https://api.example.com/user/1'); // Deduplicated
  const user3 = await fetch('https://api.example.com/user/1'); // Deduplicated
  
  return (
    <div>
      <UserProfile user={await user1.json()} />
      <UserStats user={await user2.json()} />
      <UserActivity user={await user3.json()} />
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Manual Memoization with React cache()</h3>
          <CodeBlock 
            language="tsx"
            code={`import { cache } from 'react';

// Create a memoized function
const getUser = cache(async (id: string) => {
  console.log('Fetching user:', id); // Only logs once per render
  const response = await fetch(\`https://api.example.com/users/\${id}\`);
  return response.json();
});

// Usage in multiple components
export default async function UserPage({ params }: { params: { id: string } }) {
  // These calls are memoized
  const user = await getUser(params.id);
  const userForStats = await getUser(params.id); // Same result, no new request
  
  return (
    <div>
      <UserProfile user={user} />
      <UserStats user={userForStats} />
    </div>
  );
}`}
          />
        </div>

        {/* Data Cache */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Data Cache
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Cache Control Options</h3>
          <CodeBlock 
            language="tsx"
            code={`// No caching - always fresh (SSR)
await fetch('https://api.example.com/live-data', {
  cache: 'no-store'
});

// Cache forever (until manual revalidation)
await fetch('https://api.example.com/static-data', {
  cache: 'force-cache'
});

// Revalidate every 60 seconds (ISR)
await fetch('https://api.example.com/semi-static-data', {
  next: { revalidate: 60 }
});

// Revalidate with tags
await fetch('https://api.example.com/posts', {
  next: { 
    revalidate: 3600, // 1 hour
    tags: ['posts', 'content']
  }
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">On-Demand Revalidation</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/api/revalidate/route.ts
import { NextRequest } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');
  
  if (secret !== process.env.REVALIDATION_SECRET) {
    return new Response('Invalid secret', { status: 401 });
  }
  
  try {
    // Revalidate specific tags
    revalidateTag('posts');
    revalidateTag('users');
    
    // Revalidate specific paths
    revalidatePath('/blog');
    revalidatePath('/dashboard', 'layout'); // Revalidate layout too
    
    return Response.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return Response.json({ error: 'Error revalidating' }, { status: 500 });
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Server Actions with Revalidation</h3>
          <CodeBlock 
            language="tsx"
            code={`'use server';

import { revalidateTag, revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  
  // Create post in database
  await db.post.create({
    data: { title, content }
  });
  
  // Revalidate related cache
  revalidateTag('posts');
  revalidatePath('/blog');
  revalidatePath('/dashboard/posts');
  
  return { success: true };
}`}
          />
        </div>

        {/* Full Route Cache */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🛣️ Full Route Cache
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Static vs Dynamic Routes</h3>
          <CodeBlock 
            language="tsx"
            code={`// Static route (cached at build time)
export default async function StaticPage() {
  const data = await fetch('https://api.example.com/static-content', {
    cache: 'force-cache'
  });
  
  return <div>{/* Rendered at build time */}</div>;
}

// Dynamic route (cached on first request)
export default async function DynamicPage() {
  const data = await fetch('https://api.example.com/dynamic-content', {
    next: { revalidate: 3600 } // Revalidate every hour
  });
  
  return <div>{/* Rendered on first request, then cached */}</div>;
}

// Force dynamic (never cached)
export const dynamic = 'force-dynamic';

export default async function AlwaysDynamicPage() {
  const data = await fetch('https://api.example.com/live-data', {
    cache: 'no-store'
  });
  
  return <div>{/* Always rendered on each request */}</div>;
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Route Segment Config</h3>
          <CodeBlock 
            language="tsx"
            code={`// Control caching behavior per route
export const dynamic = 'auto'; // Default
export const dynamicParams = true; // Allow dynamic params
export const revalidate = 3600; // Revalidate every hour
export const fetchCache = 'auto'; // Default fetch cache behavior
export const runtime = 'nodejs'; // or 'edge'
export const preferredRegion = 'auto'; // or specific regions

export default async function ConfiguredPage() {
  // Route behavior is controlled by exports above
  return <div>Configured route</div>;
}`}
          />
        </div>

        {/* Router Cache */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🧠 Router Cache (Client-Side)
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Prefetching and Navigation</h3>
          <CodeBlock 
            language="tsx"
            code={`import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const router = useRouter();
  
  return (
    <nav>
      {/* Automatic prefetching on hover/focus */}
      <Link href="/dashboard" prefetch={true}>
        Dashboard
      </Link>
      
      {/* Disable prefetching */}
      <Link href="/heavy-page" prefetch={false}>
        Heavy Page
      </Link>
      
      {/* Programmatic navigation */}
      <button 
        onClick={() => {
          // This will use cached version if available
          router.push('/dashboard');
          
          // Force refresh from server
          router.refresh();
        }}
      >
        Navigate
      </button>
    </nav>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Cache Duration Configuration</h3>
          <CodeBlock 
            language="javascript"
            code={`// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Configure router cache duration
    staleTimes: {
      dynamic: 30, // 30 seconds for dynamic pages
      static: 180, // 3 minutes for static pages
    },
  },
};

module.exports = nextConfig;`}
          />
        </div>

        {/* Advanced Caching Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎆 Advanced Caching Patterns
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Conditional Caching</h3>
          <CodeBlock 
            language="tsx"
            code={`async function getDataWithConditionalCaching(userId: string, isAdmin: boolean) {
  const cacheOptions = isAdmin 
    ? { cache: 'no-store' as const } // Admin sees fresh data
    : { next: { revalidate: 300 } };  // Users see cached data
    
  const response = await fetch(\`/api/user/\${userId}\`, cacheOptions);
  return response.json();
}

// Usage in component
export default async function UserProfile({ 
  params, 
  searchParams 
}: {
  params: { userId: string };
  searchParams: { admin?: string };
}) {
  const isAdmin = searchParams.admin === 'true';
  const userData = await getDataWithConditionalCaching(params.userId, isAdmin);
  
  return <div>{/* Render user data */}</div>;
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Multi-Level Caching Strategy</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/cache-strategy.ts
import { cache } from 'react';
import { Redis } from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

// Level 1: React cache (request-level)
const getFromReactCache = cache(async (key: string) => {
  console.log('React cache miss:', key);
  return getFromRedisCache(key);
});

// Level 2: Redis cache (application-level)
async function getFromRedisCache(key: string) {
  const cached = await redis.get(key);
  if (cached) {
    console.log('Redis cache hit:', key);
    return JSON.parse(cached);
  }
  
  console.log('Redis cache miss:', key);
  const data = await getFromDatabase(key);
  
  // Cache in Redis for 1 hour
  await redis.setex(key, 3600, JSON.stringify(data));
  return data;
}

// Level 3: Database (source of truth)
async function getFromDatabase(key: string) {
  console.log('Database query:', key);
  // Actual database query
  return { data: 'from database' };
}

// Usage
export async function getCachedData(id: string) {
  return getFromReactCache(\`data:\${id}\`);
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Cache Warming Strategy</h3>
          <CodeBlock 
            language="tsx"
            code={`// scripts/warm-cache.ts
import { revalidateTag } from 'next/cache';

// Warm critical pages after deployment
export async function warmCache() {
  const criticalPages = [
    'https://yoursite.com/',
    'https://yoursite.com/dashboard',
    'https://yoursite.com/pricing',
  ];
  
  const criticalData = [
    'https://api.yoursite.com/featured-posts',
    'https://api.yoursite.com/user-stats',
  ];
  
  // Warm page cache
  await Promise.all(
    criticalPages.map(url => fetch(url))
  );
  
  // Warm data cache
  await Promise.all(
    criticalData.map(url => 
      fetch(url, { next: { revalidate: 3600 } })
    )
  );
  
  console.log('Cache warming completed');
}

// Call after deployment
if (process.env.WARM_CACHE === 'true') {
  warmCache();
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Caching Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use appropriate cache strategies for each data type</li>
                <li>• Implement cache invalidation with tags</li>
                <li>• Monitor cache hit rates and performance</li>
                <li>• Use React.cache() for expensive computations</li>
                <li>• Implement graceful cache fallbacks</li>
                <li>• Cache at multiple levels (React, Redis, CDN)</li>
                <li>• Use revalidateTag for targeted invalidation</li>
                <li>• Warm critical caches after deployment</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Cache user-specific data globally</li>
                <li>• Use overly long cache durations for dynamic data</li>
                <li>• Ignore cache invalidation strategies</li>
                <li>• Cache sensitive information client-side</li>
                <li>• Over-complicate caching for simple use cases</li>
                <li>• Forget to handle cache misses gracefully</li>
                <li>• Cache without considering data freshness requirements</li>
                <li>• Use cache: 'no-store' unnecessarily</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚡ Performance Tips</h3>
            <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
              <li>• <strong>Static first:</strong> Make as much content static as possible</li>
              <li>• <strong>ISR for semi-static:</strong> Use revalidation for content that changes occasionally</li>
              <li>• <strong>No-store sparingly:</strong> Only use for truly dynamic, user-specific data</li>
              <li>• <strong>Tag strategically:</strong> Use meaningful tags for efficient invalidation</li>
              <li>• <strong>Monitor cache metrics:</strong> Track hit rates, miss rates, and invalidation frequency</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}