'use client';

import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

export default function PitfallExample() {
  const [showGoodExample, setShowGoodExample] = useState(false);
  
  const badExample = `// ❌ BAD: Trying to use browser APIs in Server Component
export default function BadComponent() {
  // This will cause an error!
  const width = window.innerWidth; // ReferenceError: window is not defined
  
  return <div>Width: {width}</div>;
}`;
  
  const goodExample = `// ✅ GOOD: Use browser APIs in Client Component
'use client';
import { useState, useEffect } from 'react';

export default function GoodComponent() {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);
  
  return <div>Width: {width}px</div>;
}`;
  
  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <button
          onClick={() => setShowGoodExample(false)}
          className={`px-4 py-2 rounded transition-colors ${
            !showGoodExample 
              ? 'bg-red-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ❌ Bad Example
        </button>
        <button
          onClick={() => setShowGoodExample(true)}
          className={`px-4 py-2 rounded transition-colors ${
            showGoodExample 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ✅ Good Example
        </button>
      </div>
      
      <CodeBlock
        code={showGoodExample ? goodExample : badExample}
        title={showGoodExample ? 'Correct Implementation' : 'Common Mistake'}
        language="jsx"
      />
      
      {!showGoodExample && (
        <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded border border-red-200 dark:border-red-800">
          <p className="text-red-800 dark:text-red-200 text-sm">
            <strong>Error:</strong> This code will fail because <code>window</code> is not available on the server. 
            Server Components run in a Node.js environment, not in the browser.
          </p>
        </div>
      )}
      
      {showGoodExample && (
        <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border border-green-200 dark:border-green-800">
          <p className="text-green-800 dark:text-green-200 text-sm">
            <strong>Solution:</strong> Use the <code>'use client'</code> directive and access browser APIs 
            inside <code>useEffect</code> to ensure they only run on the client side.
          </p>
        </div>
      )}
    </div>
  );
}