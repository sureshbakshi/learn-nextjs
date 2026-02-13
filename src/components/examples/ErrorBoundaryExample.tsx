'use client';

import { Suspense, useState, Component, ReactNode } from 'react';

// Custom Error Boundary implementation
class CustomErrorBoundary extends Component<
  { children: ReactNode; fallback: (error: Error, resetErrorBoundary: () => void) => ReactNode; onReset?: () => void },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError && this.state.error) {
      return this.props.fallback(this.state.error, this.resetErrorBoundary);
    }

    return this.props.children;
  }
}

// Component that can throw an error
function UnstableComponent({ shouldError }: { shouldError: boolean }) {
  if (shouldError) {
    throw new Error('Simulated component error!');
  }
  
  return (
    <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border border-green-200 dark:border-green-700">
      <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">
        ✅ Component Loaded Successfully
      </h4>
      <p className="text-sm text-green-600 dark:text-green-400">
        This component loaded without errors. Try clicking the "Trigger Error" button to see error boundary in action.
      </p>
    </div>
  );
}

// Error fallback component
function ErrorFallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  return (
    <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded border border-red-200 dark:border-red-700">
      <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">
        ❌ Something went wrong
      </h4>
      <p className="text-sm text-red-600 dark:text-red-400 mb-3">
        <strong>Error:</strong> {error.message}
      </p>
      <button
        onClick={resetErrorBoundary}
        className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}

// Loading component
function LoadingComponent() {
  return (
    <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded border border-blue-200 dark:border-blue-700 animate-pulse">
      <div className="h-4 bg-blue-300 dark:bg-blue-600 rounded mb-2"></div>
      <div className="h-3 bg-blue-300 dark:bg-blue-600 rounded w-3/4"></div>
      <div className="text-sm text-blue-600 dark:text-blue-400 mt-2">
        Loading component...
      </div>
    </div>
  );
}

export default function ErrorBoundaryExample() {
  const [shouldError, setShouldError] = useState(false);
  const [key, setKey] = useState(0);
  
  const handleToggleError = () => {
    setShouldError(!shouldError);
    setKey(prev => prev + 1); // Force re-render
  };
  
  const handleReset = () => {
    setShouldError(false);
    setKey(prev => prev + 1);
  };
  
  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        <button
          onClick={handleToggleError}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            shouldError
              ? 'bg-green-500 hover:bg-green-600 text-white'
              : 'bg-red-500 hover:bg-red-600 text-white'
          }`}
        >
          {shouldError ? 'Fix Component' : 'Trigger Error'}
        </button>
      </div>
      
      <CustomErrorBoundary
        key={key}
        fallback={(error, resetErrorBoundary) => <ErrorFallback error={error} resetErrorBoundary={resetErrorBoundary} />}
        onReset={handleReset}
      >
        <Suspense fallback={<LoadingComponent />}>
          <UnstableComponent shouldError={shouldError} />
        </Suspense>
      </CustomErrorBoundary>
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        💡 This demonstrates how Error Boundaries work with Suspense to handle both loading and error states gracefully.
      </div>
    </div>
  );
}