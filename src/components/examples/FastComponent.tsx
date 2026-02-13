// Simulates a fast-loading component
export default function FastComponent() {
  const data = {
    title: 'Fast Loading Content',
    content: 'This component loads immediately and renders while slower components are still loading.',
    timestamp: new Date().toISOString()
  };
  
  return (
    <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border border-green-200 dark:border-green-700">
      <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">
        ⚡ {data.title}
      </h3>
      <p className="text-sm text-green-700 dark:text-green-300 mb-2">
        {data.content}
      </p>
      <div className="text-xs text-green-600 dark:text-green-400">
        <p><strong>Rendered at:</strong> {data.timestamp}</p>
      </div>
      <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
        📈 This shows immediately while other components are still loading
      </div>
    </div>
  );
}