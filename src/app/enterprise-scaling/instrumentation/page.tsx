import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function InstrumentationPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/enterprise-scaling" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Enterprise Scaling
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Instrumentation & Monitoring
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Use instrumentation.ts for server startup code, error monitoring, and OpenTelemetry integration.
          </p>
        </div>

        {/* Instrumentation.ts Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔧 Instrumentation.ts Setup
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            The <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">instrumentation.ts</code> file runs when your Next.js server starts up, making it perfect for initializing monitoring, logging, and observability tools.
          </p>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic Setup</h3>
          <CodeBlock 
            language="typescript"
            code={`// instrumentation.ts (in project root)
export async function register() {
  // This runs when the server starts
  console.log('Server starting up...');
  
  // Initialize monitoring tools
  await initializeMonitoring();
  
  // Setup error tracking
  await setupErrorTracking();
  
  // Configure logging
  await configureLogging();
  
  console.log('Instrumentation complete');
}

async function initializeMonitoring() {
  // Your monitoring initialization code
}

async function setupErrorTracking() {
  // Error tracking setup
}

async function configureLogging() {
  // Logging configuration
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Enable in Next.js Config</h3>
          <CodeBlock 
            language="javascript"
            code={`// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    instrumentationHook: true,
  },
};

module.exports = nextConfig;`}
          />
        </div>

        {/* OpenTelemetry Integration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 OpenTelemetry Integration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Installation</h3>
          <CodeBlock 
            language="bash"
            code={`# Install OpenTelemetry packages
npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node

# Additional exporters
npm install @opentelemetry/exporter-jaeger @opentelemetry/exporter-prometheus`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">OpenTelemetry Configuration</h3>
          <CodeBlock 
            language="typescript"
            code={`// instrumentation.ts
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { JaegerExporter } from '@opentelemetry/exporter-jaeger';
import { PeriodicExportingMetricReader } from '@opentelemetry/sdk-metrics';
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { NodeSDK } = await import('@opentelemetry/sdk-node');
    const { getNodeAutoInstrumentations } = await import('@opentelemetry/auto-instrumentations-node');
    
    const sdk = new NodeSDK({
      serviceName: 'nextjs-app',
      serviceVersion: process.env.npm_package_version || '1.0.0',
      
      // Auto-instrument popular libraries
      instrumentations: [getNodeAutoInstrumentations({
        '@opentelemetry/instrumentation-fs': {
          enabled: false, // Disable file system instrumentation
        },
      })],
      
      // Configure trace exporter
      traceExporter: new JaegerExporter({
        endpoint: process.env.JAEGER_ENDPOINT || 'http://localhost:14268/api/traces',
      }),
      
      // Configure metrics
      metricReader: new PeriodicExportingMetricReader({
        exporter: new PrometheusExporter({
          port: 9090,
        }),
        exportIntervalMillis: 1000,
      }),
    });
    
    sdk.start();
    console.log('OpenTelemetry started successfully');
    
    // Graceful shutdown
    process.on('SIGTERM', () => {
      sdk.shutdown().then(
        () => console.log('OpenTelemetry terminated'),
        (err) => console.log('Error terminating OpenTelemetry', err)
      );
    });
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Custom Tracing</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/tracing.ts
import { trace, context, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('nextjs-app');

export async function tracedFunction<T>(
  name: string,
  fn: () => Promise<T>,
  attributes?: Record<string, string | number>
): Promise<T> {
  return tracer.startActiveSpan(name, { attributes }, async (span) => {
    try {
      const result = await fn();
      span.setStatus({ code: SpanStatusCode.OK });
      return result;
    } catch (error) {
      span.setStatus({ 
        code: SpanStatusCode.ERROR, 
        message: error instanceof Error ? error.message : 'Unknown error'
      });
      span.recordException(error as Error);
      throw error;
    } finally {
      span.end();
    }
  });
}

// Usage in API routes or server components
export default async function handler(req: NextRequest) {
  return tracedFunction(
    'api.user.get',
    async () => {
      const userId = req.nextUrl.searchParams.get('id');
      const user = await getUserFromDatabase(userId);
      return Response.json(user);
    },
    { 'user.id': userId }
  );
}`}
          />
        </div>

        {/* Error Monitoring */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🚨 Error Monitoring
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Sentry Integration</h3>
          <CodeBlock 
            language="typescript"
            code={`// instrumentation.ts
import * as Sentry from '@sentry/nextjs';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Server-side Sentry initialization
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV,
      tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
      
      // Performance monitoring
      profilesSampleRate: 1.0,
      
      // Error filtering
      beforeSend(event) {
        // Filter out known issues
        if (event.exception) {
          const error = event.exception.values?.[0];
          if (error?.type === 'ChunkLoadError') {
            return null; // Don't send chunk load errors
          }
        }
        return event;
      },
      
      // Custom tags
      initialScope: {
        tags: {
          component: 'nextjs-server',
          version: process.env.npm_package_version,
        },
      },
    });
    
    console.log('Sentry initialized for server');
  }
  
  if (process.env.NEXT_RUNTIME === 'edge') {
    // Edge runtime Sentry initialization
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV,
      tracesSampleRate: 0.1,
    });
    
    console.log('Sentry initialized for edge');
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Custom Error Boundary</h3>
          <CodeBlock 
            language="tsx"
            code={`// components/ErrorBoundary.tsx
'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import * as Sentry from '@sentry/nextjs';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  eventId?: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Send to Sentry
    Sentry.withScope((scope) => {
      scope.setTag('errorBoundary', true);
      scope.setContext('errorInfo', errorInfo);
      const eventId = Sentry.captureException(error);
      this.setState({ eventId });
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Something went wrong
              </h2>
              <p className="text-gray-600 mb-4">
                We've been notified and are working on a fix.
              </p>
              <button
                onClick={() => this.setState({ hasError: false })}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Try again
              </button>
              {this.state.eventId && (
                <p className="text-sm text-gray-500 mt-2">
                  Error ID: {this.state.eventId}
                </p>
              )}
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}`}
          />
        </div>

        {/* Performance Monitoring */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Performance Monitoring
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Web Vitals Tracking</h3>
          <CodeBlock 
            language="typescript"
            code={`// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Initialize performance monitoring
    await initializePerformanceMonitoring();
  }
}

async function initializePerformanceMonitoring() {
  // Custom performance metrics
  const { performance, PerformanceObserver } = await import('perf_hooks');
  
  // Monitor HTTP requests
  const httpObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'http') {
        console.log(\`HTTP Request: \${entry.name} - \${entry.duration}ms\`);
        
        // Send to monitoring service
        sendMetric('http.request.duration', entry.duration, {
          url: entry.name,
          method: 'GET', // You'd extract this from the entry
        });
      }
    });
  });
  
  httpObserver.observe({ entryTypes: ['http'] });
  
  // Monitor function performance
  const functionObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'function') {
        console.log(\`Function: \${entry.name} - \${entry.duration}ms\`);
      }
    });
  });
  
  functionObserver.observe({ entryTypes: ['function'] });
}

function sendMetric(name: string, value: number, tags: Record<string, string>) {
  // Send to your monitoring service (DataDog, New Relic, etc.)
  console.log(\`Metric: \${name} = \${value}\`, tags);
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Custom Performance Hooks</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/performance.ts
import { performance } from 'perf_hooks';

export class PerformanceTracker {
  private static instance: PerformanceTracker;
  private metrics: Map<string, number[]> = new Map();
  
  static getInstance(): PerformanceTracker {
    if (!PerformanceTracker.instance) {
      PerformanceTracker.instance = new PerformanceTracker();
    }
    return PerformanceTracker.instance;
  }
  
  startTimer(name: string): () => void {
    const start = performance.now();
    
    return () => {
      const duration = performance.now() - start;
      this.recordMetric(name, duration);
    };
  }
  
  recordMetric(name: string, value: number) {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(value);
  }
  
  getStats(name: string) {
    const values = this.metrics.get(name) || [];
    if (values.length === 0) return null;
    
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = sum / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    return { avg, min, max, count: values.length };
  }
  
  getAllStats() {
    const stats: Record<string, any> = {};
    for (const [name] of this.metrics) {
      stats[name] = this.getStats(name);
    }
    return stats;
  }
}

// Usage in API routes
export async function withPerformanceTracking<T>(
  name: string,
  fn: () => Promise<T>
): Promise<T> {
  const tracker = PerformanceTracker.getInstance();
  const stopTimer = tracker.startTimer(name);
  
  try {
    const result = await fn();
    return result;
  } finally {
    stopTimer();
  }
}`}
          />
        </div>

        {/* Logging Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📋 Structured Logging
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Winston Logger Setup</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/logger.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: 'nextjs-app',
    version: process.env.npm_package_version,
    environment: process.env.NODE_ENV,
  },
  transports: [
    // Console transport
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    
    // File transport for errors
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    
    // File transport for all logs
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

// Add production transports
if (process.env.NODE_ENV === 'production') {
  // Add cloud logging transport (e.g., CloudWatch, Stackdriver)
  logger.add(
    new winston.transports.Http({
      host: 'logs.example.com',
      port: 443,
      path: '/logs',
      ssl: true,
    })
  );
}

export default logger;

// Instrumentation setup
// instrumentation.ts
import logger from './lib/logger';

export async function register() {
  // Override console methods to use structured logging
  const originalConsoleLog = console.log;
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  
  console.log = (...args) => {
    logger.info(args.join(' '));
    originalConsoleLog(...args);
  };
  
  console.error = (...args) => {
    logger.error(args.join(' '));
    originalConsoleError(...args);
  };
  
  console.warn = (...args) => {
    logger.warn(args.join(' '));
    originalConsoleWarn(...args);
  };
  
  logger.info('Structured logging initialized');
}`}
          />
        </div>

        {/* Health Checks */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ❤️ Health Checks & Monitoring
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Health Check Endpoint</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/api/health/route.ts
import { NextResponse } from 'next/server';
import { PerformanceTracker } from '@/lib/performance';

interface HealthCheck {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  uptime: number;
  version: string;
  environment: string;
  checks: {
    database: boolean;
    redis: boolean;
    external_api: boolean;
  };
  performance: Record<string, any>;
}

export async function GET(): Promise<NextResponse<HealthCheck>> {
  const startTime = Date.now();
  
  try {
    // Check database connection
    const dbHealthy = await checkDatabase();
    
    // Check Redis connection
    const redisHealthy = await checkRedis();
    
    // Check external API
    const externalApiHealthy = await checkExternalApi();
    
    // Get performance metrics
    const tracker = PerformanceTracker.getInstance();
    const performance = tracker.getAllStats();
    
    const allHealthy = dbHealthy && redisHealthy && externalApiHealthy;
    
    const healthCheck: HealthCheck = {
      status: allHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      checks: {
        database: dbHealthy,
        redis: redisHealthy,
        external_api: externalApiHealthy,
      },
      performance,
    };
    
    const responseTime = Date.now() - startTime;
    
    return NextResponse.json(healthCheck, {
      status: allHealthy ? 200 : 503,
      headers: {
        'X-Response-Time': \`\${responseTime}ms\`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
      } as any,
      { status: 503 }
    );
  }
}

async function checkDatabase(): Promise<boolean> {
  try {
    // Your database health check logic
    // e.g., await db.raw('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

async function checkRedis(): Promise<boolean> {
  try {
    // Your Redis health check logic
    // e.g., await redis.ping();
    return true;
  } catch {
    return false;
  }
}

async function checkExternalApi(): Promise<boolean> {
  try {
    // Check external API health
    const response = await fetch('https://api.external.com/health', {
      method: 'GET',
      timeout: 5000,
    });
    return response.ok;
  } catch {
    return false;
  }
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Instrumentation Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Initialize monitoring tools in instrumentation.ts</li>
                <li>• Use structured logging with consistent formats</li>
                <li>• Implement health checks for all dependencies</li>
                <li>• Monitor both server and client-side performance</li>
                <li>• Set up alerting for critical metrics</li>
                <li>• Use distributed tracing for complex flows</li>
                <li>• Filter out noise from error reporting</li>
                <li>• Include context in error reports</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Log sensitive information (passwords, tokens)</li>
                <li>• Over-instrument and impact performance</li>
                <li>• Ignore error boundaries and global handlers</li>
                <li>• Use console.log in production without structure</li>
                <li>• Forget to handle instrumentation failures gracefully</li>
                <li>• Monitor everything without focusing on key metrics</li>
                <li>• Skip performance baseline establishment</li>
                <li>• Ignore client-side error monitoring</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚡ Key Metrics to Monitor</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Performance</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Response time</li>
                  <li>• Throughput (RPS)</li>
                  <li>• Memory usage</li>
                  <li>• CPU utilization</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Reliability</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Error rate</li>
                  <li>• Uptime</li>
                  <li>• Success rate</li>
                  <li>• Dependency health</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Business</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• User engagement</li>
                  <li>• Conversion rates</li>
                  <li>• Feature usage</li>
                  <li>• Core Web Vitals</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}