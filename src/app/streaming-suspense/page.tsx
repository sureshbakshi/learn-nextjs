import { Suspense } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import SlowComponent from '@/components/examples/SlowComponent';
import FastComponent from '@/components/examples/FastComponent';
import StreamingExample from '@/components/examples/StreamingExample';
import ErrorBoundaryExample from '@/components/examples/ErrorBoundaryExample';

export const metadata = {
  title: 'Streaming & Suspense | Next.js Learning',
  description: 'Learn how to implement progressive loading with React Suspense and streaming in Next.js',
};

export default function StreamingSuspensePage() {
  const basicSuspenseCode = `// Basic Suspense usage
import { Suspense } from 'react';
import SlowComponent from './SlowComponent';

export default function Page() {
  return (
    <div>
      <h1>Fast Content</h1>
      <Suspense fallback={<div>Loading slow content...</div>}>
        <SlowComponent />
      </Suspense>
    </div>
  );
}`;

  const nestedSuspenseCode = `// Nested Suspense boundaries
export default function Page() {
  return (
    <div>
      <Suspense fallback={<PageSkeleton />}>
        <Header />
        <main>
          <Suspense fallback={<SidebarSkeleton />}>
            <Sidebar />
          </Suspense>
          <Suspense fallback={<ContentSkeleton />}>
            <MainContent />
          </Suspense>
        </main>
      </Suspense>
    </div>
  );
}`;

  const loadingFileCode = `// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded mb-4"></div>
      <div className="h-4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
    </div>
  );
}`;

  const streamingComponentCode = `// Server Component with streaming
export default async function StreamingData() {
  // This will stream as data becomes available
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 }
  });
  
  return (
    <div>
      {data.map(item => (
        <Suspense key={item.id} fallback={<ItemSkeleton />}>
          <DataItem id={item.id} />
        </Suspense>
      ))}
    </div>
  );
}`;

  const pitfallsCode = `// ❌ COMMON PITFALLS

// 1. Using Suspense with client-only code
'use client';
export default function BadExample() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // This won't work with Suspense!
    fetchData().then(setData);
  }, []);
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {data ? <Content data={data} /> : null}
    </Suspense>
  );
}

// 2. Not handling errors in async components
export default async function BadAsyncComponent() {
  // This could throw and break the app!
  const data = await fetch('/api/data');
  return <div>{data}</div>;
}

// ✅ CORRECT APPROACHES

// 1. Use Suspense with Server Components
export default async function GoodServerComponent() {
  const data = await fetch('/api/data');
  return <Content data={data} />;
}

// Wrap in Suspense at parent level
export default function Parent() {
  return (
    <Suspense fallback={<Loading />}>
      <GoodServerComponent />
    </Suspense>
  );
}

// 2. Proper error handling
export default async function SafeAsyncComponent() {
  try {
    const data = await fetch('/api/data');
    if (!data.ok) throw new Error('Failed to fetch');
    const json = await data.json();
    return <Content data={json} />;
  } catch (error) {
    return <ErrorMessage error={error.message} />;
  }
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Streaming & Suspense
        </h1>
        
        <div className="prose prose-lg dark:prose-invert mb-8">
          <p className="text-xl text-gray-600 dark:text-gray-300">
            React Suspense and Next.js streaming enable progressive loading, allowing fast content 
            to render immediately while slower content loads in the background.
          </p>
        </div>

        {/* Key Concepts */}
        <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-indigo-800 dark:text-indigo-200 mb-4">
            Key Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
                ⏳ Suspense Benefits
              </h3>
              <ul className="text-sm text-indigo-600 dark:text-indigo-400 space-y-1">
                <li>• Progressive loading</li>
                <li>• Better perceived performance</li>
                <li>• Granular loading states</li>
                <li>• Automatic error boundaries</li>
                <li>• Server streaming support</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
                🌊 Streaming Features
              </h3>
              <ul className="text-sm text-indigo-600 dark:text-indigo-400 space-y-1">
                <li>• HTML streaming from server</li>
                <li>• Partial hydration</li>
                <li>• loading.js files</li>
                <li>• Nested loading states</li>
                <li>• SEO-friendly</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Basic Suspense */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Basic Suspense Usage
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Suspense allows you to show fallback content while waiting for components to load.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={basicSuspenseCode}
                title="Basic Suspense"
                language="tsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live Example:
              </h3>
              <div className="space-y-4">
                <FastComponent />
                <Suspense fallback={
                  <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded animate-pulse">
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                  </div>
                }>
                  <SlowComponent />
                </Suspense>
              </div>
            </div>
          </div>
        </section>

        {/* Nested Suspense */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Nested Suspense Boundaries
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Multiple Suspense boundaries allow for granular loading states and better user experience.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={nestedSuspenseCode}
                title="Nested Suspense"
                language="tsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Nested Loading Demo:
              </h3>
              <StreamingExample />
            </div>
          </div>
        </section>

        {/* Loading Files */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Route-Level Loading with loading.js
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Next.js provides loading.js files for route-level loading states that work automatically with streaming.
          </p>
          
          <CodeBlock 
            code={loadingFileCode}
            title="loading.js File"
            language="tsx"
          />
          
          <div className="mt-4 bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
              File Structure:
            </h4>
            <pre className="text-sm text-blue-700 dark:text-blue-300">
{`app/
├── dashboard/
│   ├── loading.tsx    // Shows while dashboard loads
│   ├── page.tsx
│   └── settings/
│       ├── loading.tsx // Shows while settings loads
│       └── page.tsx`}
            </pre>
          </div>
        </section>

        {/* Streaming Components */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Server Component Streaming
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Server Components can stream HTML as data becomes available, improving perceived performance.
          </p>
          
          <CodeBlock 
            code={streamingComponentCode}
            title="Streaming Server Components"
            language="tsx"
          />
        </section>

        {/* Error Boundaries */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Error Handling with Suspense
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Combine Suspense with error boundaries for robust error handling in async components.
          </p>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Error Boundary Example:
            </h3>
            <ErrorBoundaryExample />
          </div>
        </section>

        {/* Common Pitfalls */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ⚠️ Common Pitfalls
          </h2>
          
          <CodeBlock 
            code={pitfallsCode}
            title="Pitfalls and Solutions"
            language="tsx"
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
                <span>Use loading.js for route-level loading states</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Implement multiple Suspense boundaries for granular loading</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Combine with error boundaries for robust error handling</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use meaningful loading skeletons that match content structure</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Prefer Suspense with Server Components over client-side loading</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Test loading states and error scenarios thoroughly</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Performance Impact */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            📈 Performance Impact
          </h2>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                  📈 Benefits
                </h3>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• Faster Time to First Byte (TTFB)</li>
                  <li>• Improved First Contentful Paint (FCP)</li>
                  <li>• Better perceived performance</li>
                  <li>• Reduced layout shift</li>
                  <li>• Progressive enhancement</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                  ⚠️ Considerations
                </h3>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• Complexity in error handling</li>
                  <li>• Testing async components</li>
                  <li>• SEO implications</li>
                  <li>• Debugging challenges</li>
                  <li>• Hydration timing</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <a 
            href="/data-fetching" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Data Fetching & Caching
          </a>
          <a 
            href="/server-actions" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Next: Server Actions →
          </a>
        </div>
      </div>
    </div>
  );
}