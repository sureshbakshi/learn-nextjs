// ISR Example - Cached with revalidation
export default async function ISRExample() {
  const timestamp = new Date().toISOString();
  
  // Simulate API call with ISR caching
  const data = await fetch('https://jsonplaceholder.typicode.com/posts/2', {
    next: { revalidate: 30 } // Revalidate every 30 seconds
  }).then(res => res.json()).catch(() => ({
    title: 'Sample Post (Cached Fallback)',
    body: 'This is cached fallback content.',
    id: 2,
    userId: 1
  }));
  
  return (
    <div className="space-y-4">
      <div className="bg-yellow-100 dark:bg-yellow-900/30 p-4 rounded">
        <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
          ⏱️ ISR - Cached Data
        </h4>
        <div className="text-sm space-y-2">
          <p><strong>Title:</strong> {data.title}</p>
          <p><strong>Content:</strong> {data.body.substring(0, 100)}...</p>
          <p><strong>Generated at:</strong> {timestamp}</p>
        </div>
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        ⏱️ This data is cached and revalidated every 30 seconds (ISR)
        <br />
        ⚙️ Balance of performance and freshness
      </div>
    </div>
  );
}