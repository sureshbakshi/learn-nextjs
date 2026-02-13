import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function HydrationInternalsPage() {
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
            Hydration Internals
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Deep dive into React hydration process and avoiding hydration mismatch errors.
          </p>
        </div>

        {/* What is Hydration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibent text-gray-900 dark:text-white mb-4">
            💧 What is Hydration?
          </h2>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Hydration is the process where React "attaches" to server-rendered HTML, making it interactive by adding event listeners and enabling client-side functionality.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">1. Server Rendering</h3>
              <p className="text-sm text-blue-600 dark:text-blue-300">HTML generated on server with data</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">2. Client Receives</h3>
              <p className="text-sm text-green-600 dark:text-green-300">Browser gets static HTML first</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">3. React Hydrates</h3>
              <p className="text-sm text-purple-600 dark:text-purple-300">JavaScript makes it interactive</p>
            </div>
          </div>
          
          <CodeBlock 
            language="tsx"
            code={`// Server-side rendering (SSR)
// This runs on the server and generates HTML
export default async function ServerComponent() {
  const data = await fetch('https://api.example.com/data');
  const result = await data.json();
  
  return (
    <div>
      <h1>{result.title}</h1>
      <p>{result.description}</p>
      <ClientComponent initialCount={result.count} />
    </div>
  );
}

// Client-side hydration
// This runs in the browser and "hydrates" the HTML
'use client';

import { useState } from 'react';

export function ClientComponent({ initialCount }) {
  const [count, setCount] = useState(initialCount);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment (becomes interactive after hydration)
      </button>
    </div>
  );
}`}
          />
        </div>

        {/* Hydration Process */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 The Hydration Process Step-by-Step
          </h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
                Step 1: Server Renders HTML
              </h3>
              <CodeBlock 
                language="html"
                code={`<!-- Server-generated HTML -->
<div>
  <h1>Welcome to My App</h1>
  <p>Current time: 2024-01-15 10:30:00</p>
  <div>
    <p>Count: 5</p>
    <button>Increment</button>
  </div>
</div>

<!-- Note: Button is not interactive yet -->`}
              />
            </div>
            
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
                Step 2: Browser Receives HTML
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                User sees the page immediately (First Contentful Paint), but it's not interactive yet.
              </p>
              <CodeBlock 
                language="javascript"
                code={`// Browser starts downloading JavaScript bundles
// User sees static content but buttons don't work yet

console.log('HTML received, downloading JS...');

// Next.js automatically injects hydration scripts
<script src="/_next/static/chunks/main.js"></script>
<script src="/_next/static/chunks/pages/_app.js"></script>`}
              />
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-2">
                Step 3: React Hydration Begins
              </h3>
              <CodeBlock 
                language="tsx"
                code={`// React compares server HTML with what it would render
// This is called "reconciliation"

import { hydrateRoot } from 'react-dom/client';

// Next.js does this automatically
const container = document.getElementById('__next');
const root = hydrateRoot(container, <App />);

// React walks through the DOM tree and:
// 1. Compares server HTML with virtual DOM
// 2. Attaches event listeners
// 3. Sets up state management
// 4. Makes components interactive`}
              />
            </div>
            
            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-lg font-semibold text-orange-600 dark:text-orange-400 mb-2">
                Step 4: Interactive Application
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Page becomes fully interactive. Event handlers work, state updates trigger re-renders.
              </p>
              <CodeBlock 
                language="tsx"
                code={`// After hydration completes:
// ✅ onClick handlers work
// ✅ useState updates trigger re-renders
// ✅ useEffect hooks run
// ✅ All React features available

function InteractiveComponent() {
  const [isHydrated, setIsHydrated] = useState(false);
  
  useEffect(() => {
    // This only runs after hydration
    setIsHydrated(true);
    console.log('Component hydrated and interactive!');
  }, []);
  
  return (
    <button onClick={() => alert('I work now!')}>
      {isHydrated ? 'Interactive' : 'Hydrating...'}
    </button>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Hydration Mismatch Errors */}
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-red-800 dark:text-red-200 mb-4">
            ⚠️ Common Hydration Mismatch Errors
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-2">
                1. Date/Time Differences
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problematic Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// This will cause hydration mismatch
export default function TimeDisplay() {
  return (
    <div>
      Current time: {new Date().toLocaleString()}
    </div>
  );
}

// Server renders: "Current time: 10:30:00"
// Client hydrates: "Current time: 10:30:03"
// Mismatch! ⚠️`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Fixed Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useState, useEffect } from 'react';

export default function TimeDisplay() {
  const [time, setTime] = useState('');
  
  useEffect(() => {
    setTime(new Date().toLocaleString());
  }, []);
  
  return (
    <div>
      {time ? \`Current time: \${time}\` : 'Loading time...'}
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-2">
                2. Browser-Only APIs
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problematic Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// This will crash on server
export default function WindowSize() {
  return (
    <div>
      Window width: {window.innerWidth}px
    </div>
  );
}

// Error: window is not defined (on server)`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Fixed Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useState, useEffect } from 'react';

export default function WindowSize() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  
  return (
    <div>
      Window: {windowSize.width} x {windowSize.height}
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-2">
                3. Random Values
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">❌ Problematic Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// Random values will differ
export default function RandomComponent() {
  const randomId = Math.random().toString(36);
  
  return (
    <div id={randomId}>
      Random ID: {randomId}
    </div>
  );
}

// Server: id="abc123"
// Client:  id="def456"
// Mismatch! ⚠️`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">✅ Fixed Code</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useState, useEffect } from 'react';

export default function RandomComponent() {
  const [randomId, setRandomId] = useState('');
  
  useEffect(() => {
    setRandomId(Math.random().toString(36));
  }, []);
  
  return (
    <div id={randomId}>
      {randomId ? \`Random ID: \${randomId}\` : 'Generating ID...'}
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🏆 Hydration Best Practices
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                1. Use the "Two-Pass Rendering" Pattern
              </h3>
              <CodeBlock 
                language="tsx"
                code={`'use client';
import { useState, useEffect } from 'react';

export default function ClientOnlyComponent() {
  const [hasMounted, setHasMounted] = useState(false);
  
  useEffect(() => {
    setHasMounted(true);
  }, []);
  
  // First pass: render safe content for SSR
  if (!hasMounted) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
      </div>
    );
  }
  
  // Second pass: render dynamic content after hydration
  return (
    <div>
      <p>User agent: {navigator.userAgent}</p>
      <p>Screen size: {screen.width}x{screen.height}</p>
      <p>Online: {navigator.onLine ? 'Yes' : 'No'}</p>
    </div>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                2. Suppress Hydration Warnings (When Appropriate)
              </h3>
              <CodeBlock 
                language="tsx"
                code={`// For intentionally different content
export default function ServerClientDifferent() {
  return (
    <div>
      <p suppressHydrationWarning>
        {typeof window === 'undefined' 
          ? 'Rendered on server' 
          : 'Rendered on client'
        }
      </p>
    </div>
  );
}

// Only use suppressHydrationWarning when you know
// the content will be different and it's intentional`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                3. Dynamic Imports for Client-Only Components
              </h3>
              <CodeBlock 
                language="tsx"
                code={`import dynamic from 'next/dynamic';

// Dynamically import client-only components
const ClientOnlyMap = dynamic(
  () => import('../components/Map'),
  { 
    ssr: false,
    loading: () => <div>Loading map...</div>
  }
);

const ClientOnlyChart = dynamic(
  () => import('../components/Chart'),
  { ssr: false }
);

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* This won't render on server */}
      <ClientOnlyMap />
      
      {/* This also won't render on server */}
      <ClientOnlyChart data={chartData} />
    </div>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                4. Custom Hook for Hydration Detection
              </h3>
              <CodeBlock 
                language="tsx"
                code={`// hooks/useHydrated.ts
import { useState, useEffect } from 'react';

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  
  useEffect(() => {
    setHydrated(true);
  }, []);
  
  return hydrated;
}

// Usage in components
import { useHydrated } from '@/hooks/useHydrated';

export default function MyComponent() {
  const hydrated = useHydrated();
  
  if (!hydrated) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      <p>Current URL: {window.location.href}</p>
      <p>User agent: {navigator.userAgent}</p>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Debugging Hydration Issues */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 Debugging Hydration Issues
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">1. Enable Hydration Debugging</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js
module.exports = {
  experimental: {
    // Shows detailed hydration errors
    logging: {
      level: 'verbose'
    }
  },
  // Enable React strict mode for better error detection
  reactStrictMode: true
};`}
              />
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">2. Browser DevTools</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• <strong>Console:</strong> Look for hydration warnings/errors</li>
                <li>• <strong>Network tab:</strong> Check if JS bundles are loading</li>
                <li>• <strong>React DevTools:</strong> Inspect component tree</li>
                <li>• <strong>Performance tab:</strong> Monitor hydration timing</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">3. Common Error Messages</h3>
              <CodeBlock 
                language="bash"
                code={`# Hydration mismatch
"Text content does not match server-rendered HTML"

# Missing element
"Expected server HTML to contain a matching <div>"

# Extra element
"Did not expect server HTML to contain a <span>"

# Attribute mismatch
"Prop \`className\` did not match"`}
              />
            </div>
          </div>
        </div>

        {/* Performance Impact */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Hydration Performance Impact
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Performance Metrics</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>First Contentful Paint (FCP):</strong> When user sees content</li>
                <li>• <strong>Time to Interactive (TTI):</strong> When page becomes interactive</li>
                <li>• <strong>Hydration time:</strong> Duration of hydration process</li>
                <li>• <strong>Bundle size:</strong> JavaScript that needs to load</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Optimization Strategies</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Code splitting:</strong> Load only necessary JavaScript</li>
                <li>• <strong>Selective hydration:</strong> Hydrate only interactive parts</li>
                <li>• <strong>Streaming:</strong> Progressive hydration with Suspense</li>
                <li>• <strong>Preloading:</strong> Prefetch critical resources</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Measuring Hydration Performance</h3>
            <CodeBlock 
              language="tsx"
              code={`// Measure hydration timing
if (typeof window !== 'undefined') {
  const hydrationStart = performance.now();
  
  // After hydration completes
  React.useEffect(() => {
    const hydrationEnd = performance.now();
    const hydrationTime = hydrationEnd - hydrationStart;
    
    console.log(\`Hydration took \${hydrationTime.toFixed(2)}ms\`);
    
    // Send to analytics
    analytics.track('hydration_complete', {
      duration: hydrationTime,
      page: window.location.pathname
    });
  }, []);
}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}