import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function RequestLifecyclePage() {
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
            Request Lifecycle in Next.js
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Understanding how requests flow from Edge through Middleware to App Router and client.
          </p>
        </div>

        {/* Request Flow Diagram */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            🔄 Complete Request Lifecycle
          </h2>
          
          <div className="space-y-6">
            {/* Step 1: Edge Network */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                1. Edge Network Entry
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Request hits the edge network (Vercel Edge, Cloudflare, etc.)
              </p>
              <CodeBlock 
                language="bash"
                code={`# Request Flow
User Browser → DNS Resolution → Edge Network
↓
Geographic routing to nearest edge location
↓
SSL/TLS termination
↓
Request forwarding to Next.js runtime`}
              />
            </div>

            {/* Step 2: Middleware */}
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                2. Middleware Execution
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                middleware.ts runs on Edge Runtime before route handling
              </p>
              <CodeBlock 
                language="typescript"
                code={`// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  console.log('🔍 Middleware executing for:', request.url);
  
  // Authentication check
  const token = request.cookies.get('auth-token');
  
  // Geolocation-based routing
  const country = request.geo?.country || 'US';
  
  // A/B testing
  const variant = Math.random() > 0.5 ? 'A' : 'B';
  
  // Modify headers
  const response = NextResponse.next();
  response.headers.set('x-country', country);
  response.headers.set('x-variant', variant);
  
  // Conditional redirects
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};`}
              />
            </div>

            {/* Step 3: Route Resolution */}
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold text-purple-600 dark:text-purple-400 mb-2">
                3. Route Resolution & Matching
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                App Router determines which page/layout to render
              </p>
              <CodeBlock 
                language="bash"
                code={`# Route Matching Priority
1. Static routes: /about/page.tsx
2. Dynamic routes: /blog/[slug]/page.tsx
3. Catch-all routes: /docs/[...slug]/page.tsx
4. Optional catch-all: /shop/[[...slug]]/page.tsx
5. Not found: not-found.tsx

# Layout Resolution
app/layout.tsx (Root Layout)
↓
app/dashboard/layout.tsx (Nested Layout)
↓
app/dashboard/settings/page.tsx (Page Component)`}
              />
            </div>

            {/* Step 4: Server Component Rendering */}
            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-xl font-semibold text-orange-600 dark:text-orange-400 mb-2">
                4. Server Component Rendering
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Server Components execute on the server, fetch data, and render HTML
              </p>
              <CodeBlock 
                language="tsx"
                code={`// Server Component (default in app/)
export default async function BlogPost({ params }: { params: { slug: string } }) {
  console.log('🖥️ Server Component rendering on server');
  
  // This runs on the server
  const post = await fetch(\`https://api.example.com/posts/\${params.slug}\`, {
    next: { revalidate: 3600 } // ISR with 1-hour revalidation
  }).then(res => res.json());
  
  // This HTML is generated on the server
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      <ClientInteractiveComponent initialData={post} />
    </article>
  );
}`}
              />
            </div>

            {/* Step 5: Streaming & Suspense */}
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-xl font-semibold text-cyan-600 dark:text-cyan-400 mb-2">
                5. Streaming & Progressive Rendering
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                HTML streams to browser as Server Components complete
              </p>
              <CodeBlock 
                language="tsx"
                code={`// Streaming with Suspense boundaries
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <div>
      {/* This renders immediately */}
      <header>
        <h1>Dashboard</h1>
      </header>
      
      {/* This streams when data is ready */}
      <Suspense fallback={<div>Loading user profile...</div>}>
        <UserProfile />
      </Suspense>
      
      {/* This streams independently */}
      <Suspense fallback={<div>Loading analytics...</div>}>
        <AnalyticsDashboard />
      </Suspense>
    </div>
  );
}

// Slow component that doesn't block initial render
async function UserProfile() {
  // Simulated slow database query
  await new Promise(resolve => setTimeout(resolve, 2000));
  const user = await fetchUserData();
  
  return (
    <div>
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
    </div>
  );
}`}
              />
            </div>

            {/* Step 6: Client Hydration */}
            <div className="border-l-4 border-red-500 pl-6">
              <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
                6. Client-Side Hydration
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                React attaches event listeners and makes the page interactive
              </p>
              <CodeBlock 
                language="tsx"
                code={`// Client Component hydration
'use client';

import { useState, useEffect } from 'react';

export default function ClientInteractiveComponent({ initialData }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [data, setData] = useState(initialData);
  
  useEffect(() => {
    console.log('💧 Client Component hydrated!');
    setIsHydrated(true);
    
    // Client-only code
    const handleResize = () => {
      console.log('Window resized:', window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Prevent hydration mismatch
  if (!isHydrated) {
    return <div>Loading interactive features...</div>;
  }
  
  return (
    <div>
      <button onClick={() => setData({...data, likes: data.likes + 1})}>
        👍 {data.likes} likes
      </button>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Performance Considerations */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Performance Optimizations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Edge Optimizations</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Geographic distribution:</strong> Serve from nearest edge location</li>
                <li>• <strong>Edge caching:</strong> Cache static assets and API responses</li>
                <li>• <strong>Middleware efficiency:</strong> Keep middleware logic minimal</li>
                <li>• <strong>Edge runtime:</strong> Use V8 isolates for fast cold starts</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Server Optimizations</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Server Components:</strong> Reduce client-side JavaScript</li>
                <li>• <strong>Streaming:</strong> Progressive page loading</li>
                <li>• <strong>Data fetching:</strong> Parallel data loading with Promise.all</li>
                <li>• <strong>Caching:</strong> Leverage Next.js data cache and ISR</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Debugging Tools */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔧 Debugging Request Lifecycle
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Development Tools</h3>
              <CodeBlock 
                language="bash"
                code={`# Enable detailed logging
DEBUG=next:* npm run dev

# Analyze bundle
npm install @next/bundle-analyzer
ANALYZE=true npm run build

# Performance profiling
next build --profile

# Check middleware execution
console.log('Middleware:', request.url, request.method);`}
              />
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Browser DevTools</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• <strong>Network tab:</strong> Monitor request waterfall and timing</li>
                <li>• <strong>Performance tab:</strong> Analyze rendering and hydration</li>
                <li>• <strong>React DevTools:</strong> Inspect component tree and props</li>
                <li>• <strong>Lighthouse:</strong> Measure Core Web Vitals</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}