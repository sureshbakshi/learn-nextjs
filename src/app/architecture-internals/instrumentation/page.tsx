import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function InstrumentationPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/architecture-internals" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Architecture Internals
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Instrumentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Use instrumentation.ts for server startup code, monitoring, and OpenTelemetry.
          </p>
        </div>

        {/* What is Instrumentation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 What is Instrumentation?
          </h2>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Instrumentation in Next.js allows you to run code when the server starts up. It's perfect for initializing monitoring tools, setting up observability, and configuring global services.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Server Startup</h3>
              <p className="text-sm text-blue-600 dark:text-blue-300">Runs once when server initializes</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Global Setup</h3>
              <p className="text-sm text-green-600 dark:text-green-300">Configure monitoring and observability</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Performance</h3>
              <p className="text-sm text-purple-600 dark:text-purple-300">Track metrics and performance data</p>
            </div>
          </div>
          
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  Important Note
                </h3>
                <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                  <p>The instrumentation.ts file only works with the <code>output: 'standalone'</code> configuration and runs in the Node.js runtime, not Edge.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Basic Instrumentation Setup
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Create instrumentation.ts</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts (in project root)
export async function register() {
  console.log('🚀 Server starting up...');
  
  // This runs once when the server starts
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('Running in Node.js runtime');
    
    // Initialize monitoring
    await initializeMonitoring();
    
    // Setup error tracking
    await setupErrorTracking();
    
    // Connect to databases
    await connectDatabases();
    
    console.log('✅ Server initialization complete');
  }
}

async function initializeMonitoring() {
  // Your monitoring setup code
  console.log('📊 Monitoring initialized');
}

async function setupErrorTracking() {
  // Error tracking setup
  console.log('🚨 Error tracking setup complete');
}

async function connectDatabases() {
  // Database connections
  console.log('💾 Database connections established');
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Configure next.config.js</h3>
              <CodeBlock 
                language="javascript"
                code={`// next.config.js
module.exports = {
  // Required for instrumentation
  output: 'standalone',
  
  // Enable instrumentation
  experimental: {
    instrumentationHook: true,
  },
  
  // Other config...
  reactStrictMode: true,
};`}
              />
            </div>
          </div>
        </div>

        {/* OpenTelemetry Integration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 OpenTelemetry Integration
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Install OpenTelemetry Dependencies</h3>
              <CodeBlock 
                language="bash"
                code={`npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node
npm install @opentelemetry/exporter-jaeger @opentelemetry/exporter-prometheus
npm install @opentelemetry/instrumentation-http @opentelemetry/instrumentation-express`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Setup OpenTelemetry</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { JaegerExporter } from '@opentelemetry/exporter-jaeger';
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Configure OpenTelemetry
    const sdk = new NodeSDK({
      resource: new Resource({
        [SemanticResourceAttributes.SERVICE_NAME]: 'nextjs-app',
        [SemanticResourceAttributes.SERVICE_VERSION]: process.env.npm_package_version || '1.0.0',
        [SemanticResourceAttributes.DEPLOYMENT_ENVIRONMENT]: process.env.NODE_ENV || 'development',
      }),
      
      // Auto-instrument common libraries
      instrumentations: [getNodeAutoInstrumentations({
        '@opentelemetry/instrumentation-fs': {
          enabled: false, // Disable file system instrumentation
        },
      })],
      
      // Configure exporters
      traceExporter: new JaegerExporter({
        endpoint: process.env.JAEGER_ENDPOINT || 'http://localhost:14268/api/traces',
      }),
      
      metricReader: new PrometheusExporter({
        port: 9090,
      }),
    });
    
    // Initialize the SDK
    sdk.start();
    
    console.log('🔍 OpenTelemetry initialized');
    
    // Graceful shutdown
    process.on('SIGTERM', async () => {
      try {
        await sdk.shutdown();
        console.log('OpenTelemetry terminated');
      } catch (error) {
        console.log('Error terminating OpenTelemetry', error);
      } finally {
        process.exit(0);
      }
    });
  }
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Custom Tracing</h3>
              <CodeBlock 
                language="typescript"
                code={`// utils/tracing.ts
import { trace, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('nextjs-app');

export function createSpan(name: string, fn: () => Promise<any>) {
  return tracer.startActiveSpan(name, async (span) => {
    try {
      const result = await fn();
      span.setStatus({ code: SpanStatusCode.OK });
      return result;
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : 'Unknown error',
      });
      span.recordException(error as Error);
      throw error;
    } finally {
      span.end();
    }
  });
}

// Usage in API routes
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  return createSpan('api.users.get', async () => {
    const users = await fetchUsers();
    res.json(users);
  });
}`}
              />
            </div>
          </div>
        </div>

        {/* Error Monitoring */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚨 Error Monitoring and Logging
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Sentry Integration</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import * as Sentry from '@sentry/nextjs';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Initialize Sentry
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV,
      
      // Performance monitoring
      tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
      
      // Release tracking
      release: process.env.VERCEL_GIT_COMMIT_SHA || 'development',
      
      // Error filtering
      beforeSend(event, hint) {
        // Filter out known issues
        if (event.exception) {
          const error = hint.originalException;
          if (error && error.message?.includes('Non-Error promise rejection')) {
            return null;
          }
        }
        return event;
      },
      
      // Performance monitoring
      integrations: [
        new Sentry.Integrations.Http({ tracing: true }),
        new Sentry.Integrations.Express({ app: undefined }),
      ],
    });
    
    console.log('🚨 Sentry error monitoring initialized');
  }
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. Custom Logger Setup</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import winston from 'winston';

let logger: winston.Logger;

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Configure Winston logger
    logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
      ),
      defaultMeta: {
        service: 'nextjs-app',
        environment: process.env.NODE_ENV,
      },
      transports: [
        // Console output
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          ),
        }),
        
        // File output
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
        }),
        new winston.transports.File({
          filename: 'logs/combined.log',
        }),
      ],
    });
    
    // Global error handlers
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      process.exit(1);
    });
    
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });
    
    console.log('📝 Logging system initialized');
  }
}

// Export logger for use in other files
export { logger };`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Performance Monitoring</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import { performance, PerformanceObserver } from 'perf_hooks';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Monitor performance metrics
    const obs = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'measure') {
          console.log(\`📊 Performance: \${entry.name} took \${entry.duration}ms\`);
          
          // Send to monitoring service
          if (entry.duration > 1000) { // Alert for slow operations
            logger?.warn('Slow operation detected', {
              operation: entry.name,
              duration: entry.duration,
            });
          }
        }
      });
    });
    
    obs.observe({ entryTypes: ['measure'] });
    
    // Monitor memory usage
    setInterval(() => {
      const memUsage = process.memoryUsage();
      const usage = {
        rss: Math.round(memUsage.rss / 1024 / 1024), // MB
        heapTotal: Math.round(memUsage.heapTotal / 1024 / 1024),
        heapUsed: Math.round(memUsage.heapUsed / 1024 / 1024),
        external: Math.round(memUsage.external / 1024 / 1024),
      };
      
      // Log memory usage
      logger?.info('Memory usage', usage);
      
      // Alert if memory usage is high
      if (usage.heapUsed > 500) { // 500MB threshold
        logger?.warn('High memory usage detected', usage);
      }
    }, 60000); // Check every minute
    
    console.log('📊 Performance monitoring initialized');
  }
}`}
              />
            </div>
          </div>
        </div>

        {/* Database and External Services */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Database and External Service Initialization
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">1. Database Connection Pooling</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';

let prisma: PrismaClient;
let redis: Redis;

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Initialize Prisma with connection pooling
    prisma = new PrismaClient({
      log: ['query', 'info', 'warn', 'error'],
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
    
    // Test database connection
    try {
      await prisma.$connect();
      console.log('✅ Database connected successfully');
    } catch (error) {
      console.error('❌ Database connection failed:', error);
      process.exit(1);
    }
    
    // Initialize Redis
    redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      retryDelayOnFailover: 100,
      enableReadyCheck: false,
      maxRetriesPerRequest: null,
    });
    
    redis.on('connect', () => {
      console.log('✅ Redis connected successfully');
    });
    
    redis.on('error', (error) => {
      console.error('❌ Redis connection error:', error);
    });
    
    // Graceful shutdown
    process.on('SIGINT', async () => {
      console.log('Shutting down gracefully...');
      await prisma.$disconnect();
      await redis.quit();
      process.exit(0);
    });
  }
}

// Export for use in other files
export { prisma, redis };`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">2. External API Client Setup</h3>
              <CodeBlock 
                language="typescript"
                code={`// instrumentation.ts
import axios from 'axios';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Configure global axios defaults
    axios.defaults.timeout = 10000;
    axios.defaults.headers.common['User-Agent'] = 'NextJS-App/1.0';
    
    // Request interceptor
    axios.interceptors.request.use(
      (config) => {
        const start = Date.now();
        config.metadata = { startTime: start };
        
        logger?.info('API Request', {
          method: config.method,
          url: config.url,
          headers: config.headers,
        });
        
        return config;
      },
      (error) => {
        logger?.error('API Request Error', error);
        return Promise.reject(error);
      }
    );
    
    // Response interceptor
    axios.interceptors.response.use(
      (response) => {
        const duration = Date.now() - response.config.metadata.startTime;
        
        logger?.info('API Response', {
          method: response.config.method,
          url: response.config.url,
          status: response.status,
          duration,
        });
        
        return response;
      },
      (error) => {
        const duration = Date.now() - error.config?.metadata?.startTime;
        
        logger?.error('API Response Error', {
          method: error.config?.method,
          url: error.config?.url,
          status: error.response?.status,
          duration,
          message: error.message,
        });
        
        return Promise.reject(error);
      }
    );
    
    console.log('🌐 HTTP client configured');
  }
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">3. Health Check Endpoint</h3>
              <CodeBlock 
                language="typescript"
                code={`// pages/api/health.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma, redis } from '../../instrumentation';

type HealthCheck = {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  services: {
    database: 'connected' | 'disconnected';
    redis: 'connected' | 'disconnected';
    memory: {
      used: number;
      total: number;
      percentage: number;
    };
  };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<HealthCheck>
) {
  const checks = {
    database: 'disconnected' as const,
    redis: 'disconnected' as const,
  };
  
  // Check database
  try {
    await prisma.$queryRaw\`SELECT 1\`;
    checks.database = 'connected';
  } catch (error) {
    console.error('Database health check failed:', error);
  }
  
  // Check Redis
  try {
    await redis.ping();
    checks.redis = 'connected';
  } catch (error) {
    console.error('Redis health check failed:', error);
  }
  
  // Memory usage
  const memUsage = process.memoryUsage();
  const memory = {
    used: Math.round(memUsage.heapUsed / 1024 / 1024),
    total: Math.round(memUsage.heapTotal / 1024 / 1024),
    percentage: Math.round((memUsage.heapUsed / memUsage.heapTotal) * 100),
  };
  
  const isHealthy = checks.database === 'connected' && checks.redis === 'connected';
  
  const response: HealthCheck = {
    status: isHealthy ? 'healthy' : 'unhealthy',
    timestamp: new Date().toISOString(),
    services: {
      ...checks,
      memory,
    },
  };
  
  res.status(isHealthy ? 200 : 503).json(response);
}`}
              />
            </div>
          </div>
        </div>

        {/* Production Considerations */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Production Considerations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Best Practices</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Environment checks:</strong> Only run in Node.js runtime</li>
                <li>• <strong>Error handling:</strong> Graceful failure for non-critical services</li>
                <li>• <strong>Resource cleanup:</strong> Proper shutdown handlers</li>
                <li>• <strong>Health checks:</strong> Monitor service availability</li>
                <li>• <strong>Logging:</strong> Structured logging with appropriate levels</li>
                <li>• <strong>Secrets:</strong> Use environment variables</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Common Pitfalls</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Edge runtime:</strong> Instrumentation doesn't work on Edge</li>
                <li>• <strong>Blocking operations:</strong> Avoid long-running sync operations</li>
                <li>• <strong>Memory leaks:</strong> Clean up timers and connections</li>
                <li>• <strong>Error propagation:</strong> Don't crash server on non-critical failures</li>
                <li>• <strong>Development vs production:</strong> Different configurations needed</li>
                <li>• <strong>Cold starts:</strong> Minimize initialization time</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Deployment Checklist</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Configuration</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>✓ <code>output: 'standalone'</code> in next.config.js</li>
                  <li>✓ Environment variables configured</li>
                  <li>✓ Monitoring endpoints accessible</li>
                  <li>✓ Log levels appropriate for environment</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Monitoring</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li>✓ Health check endpoint working</li>
                  <li>✓ Error tracking configured</li>
                  <li>✓ Performance metrics collecting</li>
                  <li>✓ Alerts configured for critical issues</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}