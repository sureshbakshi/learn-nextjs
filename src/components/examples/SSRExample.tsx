// SSR Example - Fresh data on every request
export default async function SSRExample() {
  const timestamp = new Date().toISOString();
  
  // Simulate API call with no caching
  const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'no-store' // Always fetch fresh data
  }).then(res => res.json()).catch(() => ({
    title: 'Sample Post (Fallback)',
    body: 'This is fallback content when the API is unavailable.',
    id: 1,
    userId: 1
  }));
  
  return (
    <div className="space-y-4">
      <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded">
        <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
          🔄 SSR - Fresh Data
        </h4>
        <div className="text-sm space-y-2">
          <p><strong>Title:</strong> {data.title}</p>
          <p><strong>Content:</strong> {data.body.substring(0, 100)}...</p>
          <p><strong>Fetched at:</strong> {timestamp}</p>
        </div>
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        🔄 This data is fetched fresh on every request (SSR)
        <br />
        ⚡ No caching - always up-to-date but slower
      </div>
    </div>
  );
}