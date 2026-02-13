import { Suspense } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import ServerExample from '@/components/examples/ServerExample';
import ClientExample from '@/components/examples/ClientExample';
import PitfallExample from '@/components/examples/PitfallExample';

export const metadata = {
  title: 'Server vs Client Components | Next.js Learning',
  description: 'Learn the fundamental differences between server and client components in Next.js App Router',
};

export default function ServerClientComponentsPage() {
  const serverComponentCode = `// app/dashboard/page.jsx (Server Component)
import RecentActivities from './recent-activities';

export default async function Page() {
  // This fetch happens on the server during render
  const res = await fetch('https://api.example.com/activities', { 
    next: { revalidate: 60 } 
  });
  const activities = await res.json();
  
  return (
    <div>
      <h1>Dashboard</h1>
      <RecentActivities activities={activities} />
    </div>
  );
}`;

  const clientComponentCode = `// components/LikeButton.jsx
'use client';
import { useState } from 'react';

export default function LikeButton({ initial }) {
  const [count, setCount] = useState(initial);
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count} ❤️
    </button>
  );
}`;

  const pitfallCode = `// ❌ WRONG: This will cause an error
// components/BadServerComponent.jsx (Server Component)
import { useState } from 'react'; // Error: useState is client-only

export default function BadServerComponent() {
  const [count, setCount] = useState(0); // This won't work!
  
  return <div>Count: {count}</div>;
}

// ✅ CORRECT: Move interactive logic to client component
// components/GoodServerComponent.jsx (Server Component)
import InteractiveButton from './InteractiveButton';

export default function GoodServerComponent() {
  return (
    <div>
      <h1>Server-rendered content</h1>
      <InteractiveButton initialCount={0} />
    </div>
  );
}

// components/InteractiveButton.jsx (Client Component)
'use client';
import { useState } from 'react';

export default function InteractiveButton({ initialCount }) {
  const [count, setCount] = useState(initialCount);
  return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Server vs Client Components
        </h1>
        
        <div className="prose prose-lg dark:prose-invert mb-8">
          <p className="text-xl text-gray-600 dark:text-gray-300">
            In Next.js App Router, components are <strong>Server Components by default</strong>. 
            This means they render on the server, resulting in smaller JavaScript bundles and better performance.
          </p>
        </div>

        {/* Key Concepts */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
            Key Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🖥️ Server Components
              </h3>
              <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <li>• Render on the server</li>
                <li>• Can access server-only resources</li>
                <li>• No JavaScript sent to client</li>
                <li>• Can use async/await for data fetching</li>
                <li>• Cannot use hooks or browser APIs</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🌐 Client Components
              </h3>
              <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <li>• Render on the client (browser)</li>
                <li>• Can use React hooks</li>
                <li>• Can handle user interactions</li>
                <li>• Access to browser APIs</li>
                <li>• Require 'use client' directive</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Server Component Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Server Component Example
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Server components can fetch data directly and render on the server. 
            They're perfect for displaying data that doesn't require user interaction.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={serverComponentCode}
                title="Server Component"
                language="jsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live Example:
              </h3>
              <Suspense fallback={<div className="text-gray-500">Loading server data...</div>}>
                <ServerExample />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Client Component Example */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Client Component Example
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Client components are needed for interactivity, state management, and browser APIs. 
            Use them sparingly and only when necessary.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <CodeBlock 
                code={clientComponentCode}
                title="Client Component"
                language="jsx"
              />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Live Example:
              </h3>
              <ClientExample initialCount={5} />
            </div>
          </div>
        </section>

        {/* Common Pitfalls */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ⚠️ Common Pitfalls
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Here are the most common mistakes when working with server and client components:
          </p>
          
          <div className="mb-6">
            <CodeBlock 
              code={pitfallCode}
              title="Common Pitfalls and Solutions"
              language="jsx"
            />
          </div>
          
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
            <h3 className="font-semibold text-red-800 dark:text-red-200 mb-4">
              Interactive Pitfall Example:
            </h3>
            <PitfallExample />
          </div>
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
                <span>Keep most components as Server Components by default</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Only use 'use client' when you need interactivity, hooks, or browser APIs</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Move client components to leaf nodes in your component tree</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Use Server Components for data fetching and static content</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✅</span>
                <span>Pass server-fetched data as props to client components</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-700">
          <a 
            href="/" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Back to Home
          </a>
          <a 
            href="/data-fetching" 
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Next: Data Fetching →
          </a>
        </div>
      </div>
    </div>
  );
}