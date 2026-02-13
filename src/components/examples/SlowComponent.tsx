// Simulates a slow-loading server component
export default async function SlowComponent() {
  // Simulate slow data fetching
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const data = {
    title: 'Slow Loading Content',
    content: 'This component took 2 seconds to load, demonstrating Suspense fallback behavior.',
    loadTime: '2 seconds',
    timestamp: new Date().toISOString()
  };
  
  return (
    <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded border border-orange-200 dark:border-orange-700">
      <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">
        ⏳ {data.title}
      </h3>
      <p className="text-sm text-orange-700 dark:text-orange-300 mb-2">
        {data.content}
      </p>
      <div className="text-xs text-orange-600 dark:text-orange-400 space-y-1">
        <p><strong>Load Time:</strong> {data.loadTime}</p>
        <p><strong>Rendered at:</strong> {data.timestamp}</p>
      </div>
      <div className="mt-2 text-xs text-green-600 dark:text-green-400">
        ✅ This demonstrates how Suspense shows fallback content while this component loads
      </div>
    </div>
  );
}