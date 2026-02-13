// This is a Server Component - runs on the server
// No 'use client' directive needed

export default async function ServerExample() {
  // Simulate server-side data fetching
  const data = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    next: { revalidate: 60 } // ISR: revalidate every 60 seconds
  }).then(res => res.json()).catch(() => ({
    title: 'Example Post',
    body: 'This is example content fetched on the server.',
    id: 1
  }));
  
  const serverTime = new Date().toISOString();
  
  return (
    <div className="space-y-4">
      <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded">
        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
          Server-fetched Data:
        </h4>
        <h5 className="font-medium text-gray-900 dark:text-white">
          {data.title}
        </h5>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
          {data.body}
        </p>
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        🖥️ Rendered on server at: {serverTime}
      </div>
      
      <div className="text-sm text-green-600 dark:text-green-400">
        ✅ This component:
        <ul className="text-xs mt-1 space-y-1">
          <li>• Fetches data on the server</li>
          <li>• Sends only HTML to the client</li>
          <li>• No JavaScript bundle impact</li>
          <li>• SEO-friendly</li>
        </ul>
      </div>
    </div>
  );
}