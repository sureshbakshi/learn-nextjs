// This is a Server Component - it runs on the server
// Notice: No 'use client' directive

export default async function ServerTimeDisplay() {
  // This fetch happens on the server during render
  // In a real app, this could be a database query or API call
  const serverTime = new Date().toISOString();
  
  // Simulate some server-side processing time
  await new Promise(resolve => setTimeout(resolve, 100));
  
  return (
    <div className="text-sm text-gray-700 dark:text-gray-300">
      <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
        Server rendered at: {serverTime}
      </span>
      <p className="text-xs mt-1 text-gray-500">
        This component runs on the server and the time is generated during SSR
      </p>
    </div>
  );
}