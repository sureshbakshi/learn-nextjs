'use client';

import { Suspense, lazy, useState, useEffect } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

// Simulate dynamic micro-frontend loading
const DynamicMicroFrontend = lazy(() => {
  return new Promise<{ default: React.ComponentType }>((resolve) => {
    setTimeout(() => {
      resolve({
        default: () => (
          <div className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg">
            <h3 className="text-xl font-bold mb-2">Dynamic Micro-Frontend</h3>
            <p>This component was loaded dynamically from a remote micro-frontend.</p>
            <div className="mt-4 p-3 bg-white/20 rounded">
              <p className="text-sm">Simulated remote component with its own state and lifecycle.</p>
            </div>
          </div>
        )
      });
    }, 1000);
  });
});

interface MicroFrontendConfig {
  name: string;
  url: string;
  scope: string;
  module: string;
  status: 'online' | 'offline' | 'loading';
}

const microFrontends: MicroFrontendConfig[] = [
  {
    name: 'User Management',
    url: 'http://localhost:3001',
    scope: 'userMfe',
    module: './UserDashboard',
    status: 'online'
  },
  {
    name: 'Product Catalog',
    url: 'http://localhost:3002',
    scope: 'productMfe',
    module: './ProductList',
    status: 'online'
  },
  {
    name: 'Analytics Dashboard',
    url: 'http://localhost:3003',
    scope: 'analyticsMfe',
    module: './Analytics',
    status: 'offline'
  }
];

const moduleConfig = `// next.config.js - Module Federation Configuration
const ModuleFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack: (config, options) => {
    const { isServer } = options;
    
    config.plugins.push(
      new ModuleFederationPlugin({
        name: 'shell',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          userMfe: \`userMfe@http://localhost:3001/_next/static/chunks/remoteEntry.js\`,
          productMfe: \`productMfe@http://localhost:3002/_next/static/chunks/remoteEntry.js\`,
          analyticsMfe: \`analyticsMfe@http://localhost:3003/_next/static/chunks/remoteEntry.js\`,
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: false,
          },
          'react-dom': {
            singleton: true,
            requiredVersion: false,
          },
        },
      })
    );
    
    return config;
  },
};`;

const dynamicImportExample = `// Dynamic Micro-Frontend Loading with Error Handling
import { ComponentType, lazy, Suspense } from 'react';

interface MicroFrontendProps {
  scope: string;
  module: string;
  url: string;
  fallback?: ComponentType;
}

class MicroFrontendLoader {
  private static loadedScripts = new Set<string>();
  private static cache = new Map<string, Promise<any>>();

  static async loadMicroFrontend({ scope, module, url }: MicroFrontendProps) {
    const key = \`\${scope}:\${module}\`;
    
    if (this.cache.has(key)) {
      return this.cache.get(key);
    }

    const promise = this.loadRemoteModule(scope, module, url);
    this.cache.set(key, promise);
    return promise;
  }

  private static async loadRemoteModule(scope: string, module: string, url: string) {
    // Load remote script if not already loaded
    if (!this.loadedScripts.has(url)) {
      await this.loadScript(url);
      this.loadedScripts.add(url);
    }

    // Initialize the remote container
    const container = (window as any)[scope];
    if (!container) {
      throw new Error(\`Remote container \${scope} not found\`);
    }

    await container.init(__webpack_share_scopes__.default);
    const factory = await container.get(module);
    return factory();
  }

  private static loadScript(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.type = 'text/javascript';
      script.async = true;
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(\`Failed to load script: \${url}\`));
      
      document.head.appendChild(script);
    });
  }
}

// React Component for Dynamic Loading
export function DynamicMicroFrontend({ scope, module, url, fallback: Fallback }: MicroFrontendProps) {
  const [Component, setComponent] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    MicroFrontendLoader.loadMicroFrontend({ scope, module, url })
      .then((loadedModule) => {
        setComponent(() => loadedModule.default || loadedModule);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [scope, module, url]);

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-32 rounded">Loading micro-frontend...</div>;
  }

  if (error) {
    return Fallback ? <Fallback /> : (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Error loading micro-frontend: {error}
      </div>
    );
  }

  return Component ? <Component /> : null;
}`;

const orchestrationExample = `// Micro-Frontend Orchestration with State Management
import { createContext, useContext, useReducer, ReactNode } from 'react';

interface MicroFrontendState {
  loadedMicroFrontends: Set<string>;
  sharedState: Record<string, any>;
  eventBus: EventTarget;
}

type MicroFrontendAction = 
  | { type: 'REGISTER_MFE'; payload: string }
  | { type: 'UNREGISTER_MFE'; payload: string }
  | { type: 'UPDATE_SHARED_STATE'; payload: { key: string; value: any } }
  | { type: 'BROADCAST_EVENT'; payload: { type: string; data: any } };

const MicroFrontendContext = createContext<{
  state: MicroFrontendState;
  dispatch: React.Dispatch<MicroFrontendAction>;
} | null>(null);

function microFrontendReducer(state: MicroFrontendState, action: MicroFrontendAction): MicroFrontendState {
  switch (action.type) {
    case 'REGISTER_MFE':
      return {
        ...state,
        loadedMicroFrontends: new Set([...state.loadedMicroFrontends, action.payload])
      };
    
    case 'UNREGISTER_MFE':
      const newSet = new Set(state.loadedMicroFrontends);
      newSet.delete(action.payload);
      return {
        ...state,
        loadedMicroFrontends: newSet
      };
    
    case 'UPDATE_SHARED_STATE':
      return {
        ...state,
        sharedState: {
          ...state.sharedState,
          [action.payload.key]: action.payload.value
        }
      };
    
    case 'BROADCAST_EVENT':
      state.eventBus.dispatchEvent(new CustomEvent(action.payload.type, {
        detail: action.payload.data
      }));
      return state;
    
    default:
      return state;
  }
}

export function MicroFrontendOrchestrator({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(microFrontendReducer, {
    loadedMicroFrontends: new Set(),
    sharedState: {},
    eventBus: new EventTarget()
  });

  return (
    <MicroFrontendContext.Provider value={{ state, dispatch }}>
      {children}
    </MicroFrontendContext.Provider>
  );
}

export function useMicroFrontendOrchestrator() {
  const context = useContext(MicroFrontendContext);
  if (!context) {
    throw new Error('useMicroFrontendOrchestrator must be used within MicroFrontendOrchestrator');
  }
  return context;
}`;

export default function MicroFrontendsPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [loadDynamicMfe, setLoadDynamicMfe] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'configuration', label: 'Configuration' },
    { id: 'dynamic-loading', label: 'Dynamic Loading' },
    { id: 'orchestration', label: 'Orchestration' },
    { id: 'demo', label: 'Live Demo' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Micro-Frontends Architecture
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Enterprise-scale frontend architecture using Module Federation and dynamic imports.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                selectedTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Micro-Frontends Overview
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Benefits
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Independent deployment and scaling</li>
                  <li>• Technology diversity and team autonomy</li>
                  <li>• Fault isolation and resilience</li>
                  <li>• Parallel development workflows</li>
                  <li>• Legacy system integration</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Challenges
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Increased complexity and coordination</li>
                  <li>• Shared state management</li>
                  <li>• Performance overhead</li>
                  <li>• Testing and debugging complexity</li>
                  <li>• Consistent UX across teams</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Micro-Frontend Status Dashboard */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Registered Micro-Frontends
            </h3>
            <div className="grid gap-4">
              {microFrontends.map((mfe) => (
                <div key={mfe.name} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{mfe.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{mfe.url}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      mfe.status === 'online' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : mfe.status === 'offline'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {mfe.status}
                    </span>
                    <code className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                      {mfe.scope}/{mfe.module}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'configuration' && (
        <div className="space-y-6">
          <CodeBlock
            code={moduleConfig}
            language="javascript"
            title="Module Federation Configuration"
          />
          
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Configuration Best Practices
            </h3>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200">
              <li>• Use singleton sharing for React and React-DOM to avoid conflicts</li>
              <li>• Implement fallback strategies for offline micro-frontends</li>
              <li>• Version your shared dependencies carefully</li>
              <li>• Use environment-specific remote URLs</li>
              <li>• Implement health checks for remote services</li>
            </ul>
          </div>
        </div>
      )}

      {selectedTab === 'dynamic-loading' && (
        <div className="space-y-6">
          <CodeBlock
            code={dynamicImportExample}
            language="typescript"
            title="Dynamic Micro-Frontend Loading"
          />
        </div>
      )}

      {selectedTab === 'orchestration' && (
        <div className="space-y-6">
          <CodeBlock
            code={orchestrationExample}
            language="typescript"
            title="Micro-Frontend Orchestration"
          />
        </div>
      )}

      {selectedTab === 'demo' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Dynamic Loading Demo
            </h3>
            <button
              onClick={() => setLoadDynamicMfe(!loadDynamicMfe)}
              className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {loadDynamicMfe ? 'Unload' : 'Load'} Dynamic Micro-Frontend
            </button>
            
            {loadDynamicMfe && (
              <Suspense fallback={
                <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-32 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 dark:text-gray-400">Loading micro-frontend...</span>
                </div>
              }>
                <DynamicMicroFrontend />
              </Suspense>
            )}
          </div>
        </div>
      )}
    </div>
  );
}