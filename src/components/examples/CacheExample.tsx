'use client';

import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

type CacheStrategy = 'no-store' | 'force-cache' | 'revalidate';

export default function CacheExample() {
  const [selectedStrategy, setSelectedStrategy] = useState<CacheStrategy>('revalidate');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  const strategies = {
    'no-store': {
      name: 'SSR (no-store)',
      description: 'Fresh data on every request',
      code: `fetch(url, { cache: 'no-store' })`,
      color: 'red'
    },
    'force-cache': {
      name: 'SSG (force-cache)',
      description: 'Cache indefinitely',
      code: `fetch(url, { cache: 'force-cache' })`,
      color: 'green'
    },
    'revalidate': {
      name: 'ISR (revalidate)',
      description: 'Cache with periodic revalidation',
      code: `fetch(url, { next: { revalidate: 60 } })`,
      color: 'yellow'
    }
  };
  
  const simulateFetch = async () => {
    setIsLoading(true);
    
    // Simulate different fetch behaviors
    const delay = selectedStrategy === 'no-store' ? 1000 : 
                  selectedStrategy === 'force-cache' ? 100 : 500;
    
    await new Promise(resolve => setTimeout(resolve, delay));
    
    const mockData = {
      strategy: selectedStrategy,
      timestamp: new Date().toISOString(),
      cached: selectedStrategy !== 'no-store',
      revalidateTime: selectedStrategy === 'revalidate' ? '60 seconds' : 'N/A'
    };
    
    setResult(mockData);
    setIsLoading(false);
  };
  
  const strategy = strategies[selectedStrategy];
  
  return (
    <div className="space-y-6">
      {/* Strategy Selector */}
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
          Choose a Caching Strategy:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {Object.entries(strategies).map(([key, strat]) => (
            <button
              key={key}
              onClick={() => setSelectedStrategy(key as CacheStrategy)}
              className={`p-3 rounded border-2 transition-colors text-left ${
                selectedStrategy === key
                  ? `border-${strat.color}-500 bg-${strat.color}-50 dark:bg-${strat.color}-900/20`
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className={`font-medium text-${strat.color}-800 dark:text-${strat.color}-200`}>
                {strat.name}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {strat.description}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Code Example */}
      <div>
        <CodeBlock
          code={strategy.code}
          title={`${strategy.name} Implementation`}
          language="javascript"
        />
      </div>
      
      {/* Simulate Button */}
      <div className="text-center">
        <button
          onClick={simulateFetch}
          disabled={isLoading}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            isLoading
              ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
              : `bg-${strategy.color}-500 hover:bg-${strategy.color}-600 text-white`
          }`}
        >
          {isLoading ? 'Fetching...' : `Simulate ${strategy.name}`}
        </button>
      </div>
      
      {/* Results */}
      {result && (
        <div className={`bg-${strategy.color}-50 dark:bg-${strategy.color}-900/20 p-4 rounded border border-${strategy.color}-200 dark:border-${strategy.color}-700`}>
          <h5 className={`font-semibold text-${strategy.color}-800 dark:text-${strategy.color}-200 mb-2`}>
            Fetch Result:
          </h5>
          <div className="text-sm space-y-1">
            <p><strong>Strategy:</strong> {result.strategy}</p>
            <p><strong>Timestamp:</strong> {result.timestamp}</p>
            <p><strong>Cached:</strong> {result.cached ? 'Yes' : 'No'}</p>
            <p><strong>Revalidate:</strong> {result.revalidateTime}</p>
          </div>
        </div>
      )}
      
      {/* Performance Notes */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
        <h5 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
          Performance Impact:
        </h5>
        <div className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
          <p><strong>SSR (no-store):</strong> Slowest but always fresh</p>
          <p><strong>ISR (revalidate):</strong> Good balance of speed and freshness</p>
          <p><strong>SSG (force-cache):</strong> Fastest but potentially stale</p>
        </div>
      </div>
    </div>
  );
}