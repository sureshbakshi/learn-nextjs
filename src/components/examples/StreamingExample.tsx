import { Suspense } from 'react';

// Simulate different loading speeds
async function HeaderContent() {
  await new Promise(resolve => setTimeout(resolve, 500));
  return (
    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded">
      <h4 className="font-medium text-blue-800 dark:text-blue-200">Header (500ms)</h4>
      <p className="text-sm text-blue-600 dark:text-blue-400">Fast loading header content</p>
    </div>
  );
}

async function SidebarContent() {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return (
    <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded">
      <h4 className="font-medium text-purple-800 dark:text-purple-200">Sidebar (1.5s)</h4>
      <p className="text-sm text-purple-600 dark:text-purple-400">Medium loading sidebar</p>
    </div>
  );
}

async function MainContent() {
  await new Promise(resolve => setTimeout(resolve, 2500));
  return (
    <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded">
      <h4 className="font-medium text-red-800 dark:text-red-200">Main Content (2.5s)</h4>
      <p className="text-sm text-red-600 dark:text-red-400">Slow loading main content</p>
    </div>
  );
}

function LoadingSkeleton({ title }: { title: string }) {
  return (
    <div className="bg-gray-200 dark:bg-gray-700 p-3 rounded animate-pulse">
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
      <div className="text-xs text-gray-500 mt-1">Loading {title}...</div>
    </div>
  );
}

export default function StreamingExample() {
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Watch how different sections load progressively:
      </div>
      
      {/* Header - loads first */}
      <Suspense fallback={<LoadingSkeleton title="header" />}>
        <HeaderContent />
      </Suspense>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sidebar - loads second */}
        <Suspense fallback={<LoadingSkeleton title="sidebar" />}>
          <SidebarContent />
        </Suspense>
        
        {/* Main content - loads last */}
        <Suspense fallback={<LoadingSkeleton title="main content" />}>
          <MainContent />
        </Suspense>
      </div>
      
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-4">
        💡 Each section has its own Suspense boundary and loads independently
      </div>
    </div>
  );
}