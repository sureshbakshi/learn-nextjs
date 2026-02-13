// SSG Example - Static data
export default async function SSGExample() {
  const buildTime = new Date().toISOString();
  
  // Simulate API call with static caching
  const data = await fetch('https://jsonplaceholder.typicode.com/posts/3', {
    cache: 'force-cache' // Cache indefinitely
  }).then(res => res.json()).catch(() => ({
    title: 'Sample Post (Static)',
    body: 'This is static content generated at build time.',
    id: 3,
    userId: 1
  }));
  
  return (
    <div className="space-y-4">
      <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded">
        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
          💾 SSG - Static Data
        </h4>
        <div className="text-sm space-y-2">
          <p><strong>Title:</strong> {data.title}</p>
          <p><strong>Content:</strong> {data.body.substring(0, 100)}...</p>
          <p><strong>Built at:</strong> {buildTime}</p>
        </div>
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        💾 This data is cached at build time (SSG)
        <br />
        ⚡ Fastest performance but data may be stale
      </div>
    </div>
  );
}