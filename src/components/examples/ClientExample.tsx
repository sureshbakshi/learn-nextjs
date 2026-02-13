'use client';

import { useState, useEffect } from 'react';

interface ClientExampleProps {
  initialCount: number;
}

export default function ClientExample({ initialCount }: ClientExampleProps) {
  const [count, setCount] = useState(initialCount);
  const [mounted, setMounted] = useState(false);
  const [browserInfo, setBrowserInfo] = useState('');
  
  useEffect(() => {
    setMounted(true);
    // Browser-only code
    setBrowserInfo(`${navigator.userAgent.split(' ')[0]} on ${navigator.platform}`);
  }, []);
  
  if (!mounted) {
    return <div className="text-gray-500">Hydrating...</div>;
  }
  
  return (
    <div className="space-y-4">
      <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded">
        <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">
          Interactive Component:
        </h4>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCount(c => c - 1)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            -
          </button>
          <span className="font-mono text-lg font-bold text-gray-900 dark:text-white">
            {count}
          </span>
          <button
            onClick={() => setCount(c => c + 1)}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
          >
            +
          </button>
        </div>
        
        <div className="mt-2 text-xs text-gray-600 dark:text-gray-300">
          🌐 Browser: {browserInfo}
        </div>
      </div>
      
      <div className="text-sm text-orange-600 dark:text-orange-400">
        ⚡ This component:
        <ul className="text-xs mt-1 space-y-1">
          <li>• Uses React hooks (useState, useEffect)</li>
          <li>• Handles user interactions</li>
          <li>• Accesses browser APIs</li>
          <li>• Hydrates on the client</li>
        </ul>
      </div>
    </div>
  );
}