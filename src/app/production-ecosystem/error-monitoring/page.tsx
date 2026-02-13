'use client';

import Link from 'next/link';
import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

export default function ErrorMonitoringPage() {
  const [activeTab, setActiveTab] = useState('errorBoundaries');

  const errorBoundariesExample = `// components/ErrorBoundary.tsx
'use client';

import React from 'react';
import * as Sentry from '@sentry/nextjs';

interface Props {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; resetError: () => void }>;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to Sentry
    Sentry.captureException(error, {
      contexts: {
        react: {
          componentStack: errorInfo.componentStack,
        },
      },
    });

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      return (
        <FallbackComponent 
          error={this.state.error!} 
          resetError={this.resetError} 
        />
      );
    }

    return this.props.children;
  }
}

// Default error fallback component
function DefaultErrorFallback({ 
  error, 
  resetError 
}: { 
  error: Error; 
  resetError: () => void; 
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="flex-shrink-0">
            <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-gray-800">
              Something went wrong
            </h3>
          </div>
        </div>
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {error.message || 'An unexpected error occurred'}
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={resetError}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Try again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-400"
          >
            Reload page
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorBoundary;`;

  const sentrySetupExample = `// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,
  
  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
  
  replaysOnErrorSampleRate: 1.0,
  
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,
  
  // You can remove this option if you're not planning to use the Sentry Session Replay feature:
  integrations: [
    new Sentry.Replay({
      // Additional Replay configuration goes in here, for example:
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
});

// sentry.server.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1,
  debug: false,
});

// sentry.edge.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1,
  debug: false,
});`;

  const loggingExample = `// lib/logger.ts
import winston from 'winston';
import * as Sentry from '@sentry/nextjs';

// Create logger instance
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'nextjs-app' },
  transports: [
    // Write all logs with importance level of \`error\` or less to \`error.log\`
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    // Write all logs with importance level of \`info\` or less to \`combined.log\`
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

// If we're not in production then log to the console with the format:
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

// Custom logging functions
export const log = {
  info: (message: string, meta?: any) => {
    logger.info(message, meta);
  },
  
  warn: (message: string, meta?: any) => {
    logger.warn(message, meta);
    // Send warnings to Sentry in production
    if (process.env.NODE_ENV === 'production') {
      Sentry.captureMessage(message, 'warning');
    }
  },
  
  error: (message: string, error?: Error, meta?: any) => {
    logger.error(message, { error: error?.stack, ...meta });
    // Send errors to Sentry
    if (error) {
      Sentry.captureException(error);
    } else {
      Sentry.captureMessage(message, 'error');
    }
  },
  
  debug: (message: string, meta?: any) => {
    logger.debug(message, meta);
  },
};

// API route error handler
export function handleApiError(error: unknown, req: any) {
  const errorMessage = error instanceof Error ? error.message : 'Unknown error';
  const errorStack = error instanceof Error ? error.stack : undefined;
  
  log.error('API Error', error instanceof Error ? error : new Error(errorMessage), {
    url: req.url,
    method: req.method,
    userAgent: req.headers['user-agent'],
    ip: req.ip || req.connection.remoteAddress,
  });
  
  return {
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal Server Error' 
      : errorMessage,
    ...(process.env.NODE_ENV !== 'production' && { stack: errorStack }),
  };
}`;

  const performanceMonitoringExample = `// lib/performance.ts
import * as Sentry from '@sentry/nextjs';

// Performance monitoring utilities
export const performance = {
  // Measure function execution time
  measureAsync: async <T>(name: string, fn: () => Promise<T>): Promise<T> => {
    const startTime = Date.now();
    const transaction = Sentry.startTransaction({ name });
    
    try {
      const result = await fn();
      const duration = Date.now() - startTime;
      
      // Log performance metrics
      console.log(\`[PERF] \${name}: \${duration}ms\`);
      
      // Send to Sentry
      transaction.setData('duration', duration);
      transaction.setStatus('ok');
      
      return result;
    } catch (error) {
      transaction.setStatus('internal_error');
      throw error;
    } finally {
      transaction.finish();
    }
  },
  
  // Measure sync function execution time
  measure: <T>(name: string, fn: () => T): T => {
    const startTime = Date.now();
    
    try {
      const result = fn();
      const duration = Date.now() - startTime;
      
      console.log(\`[PERF] \${name}: \${duration}ms\`);
      
      // Send custom metric to Sentry
      Sentry.addBreadcrumb({
        message: \`Performance: \${name}\`,
        level: 'info',
        data: { duration },
      });
      
      return result;
    } catch (error) {
      Sentry.captureException(error);
      throw error;
    }
  },
  
  // Web Vitals monitoring
  reportWebVitals: (metric: any) => {
    // Send to analytics service
    if (process.env.NODE_ENV === 'production') {
      Sentry.addBreadcrumb({
        message: \`Web Vital: \${metric.name}\`,
        level: 'info',
        data: {
          value: metric.value,
          rating: metric.rating,
        },
      });
      
      // Send to Google Analytics 4
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', metric.name, {
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          event_category: 'Web Vitals',
          event_label: metric.id,
          non_interaction: true,
        });
      }
    }
  },
};

// Custom hook for error reporting
export function useErrorHandler() {
  const reportError = (error: Error, errorInfo?: any) => {
    Sentry.withScope((scope) => {
      if (errorInfo) {
        scope.setContext('errorInfo', errorInfo);
      }
      Sentry.captureException(error);
    });
  };
  
  return { reportError };
}`;

  const healthCheckExample = `// app/api/health/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { log } from '@/lib/logger';

export async function GET() {
  const startTime = Date.now();
  const checks = {
    database: false,
    redis: false,
    external_api: false,
  };
  
  try {
    // Database health check
    try {
      await prisma.$queryRaw\`SELECT 1\`;
      checks.database = true;
    } catch (error) {
      log.error('Database health check failed', error instanceof Error ? error : new Error('Unknown database error'));
    }
    
    // Redis health check (if using Redis)
    try {
      // await redis.ping();
      checks.redis = true; // Placeholder
    } catch (error) {
      log.error('Redis health check failed', error instanceof Error ? error : new Error('Unknown Redis error'));
    }
    
    // External API health check
    try {
      const response = await fetch('https://api.example.com/health', {
        method: 'GET',
        timeout: 5000,
      });
      checks.external_api = response.ok;
    } catch (error) {
      log.error('External API health check failed', error instanceof Error ? error : new Error('Unknown API error'));
    }
    
    const responseTime = Date.now() - startTime;
    const isHealthy = Object.values(checks).every(Boolean);
    
    const healthStatus = {
      status: isHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
      responseTime: \`\${responseTime}ms\`,
      checks,
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV,
    };
    
    return NextResponse.json(healthStatus, {
      status: isHealthy ? 200 : 503,
    });
  } catch (error) {
    log.error('Health check failed', error instanceof Error ? error : new Error('Unknown health check error'));
    
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        error: 'Health check failed',
      },
      { status: 500 }
    );
  }
}

// Monitoring middleware
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import * as Sentry from '@sentry/nextjs';

export function middleware(request: NextRequest) {
  const startTime = Date.now();
  
  // Add request ID for tracing
  const requestId = crypto.randomUUID();
  const response = NextResponse.next();
  
  response.headers.set('x-request-id', requestId);
  
  // Log request
  console.log(\`[\${new Date().toISOString()}] \${request.method} \${request.url} - Request ID: \${requestId}\`);
  
  // Add Sentry context
  Sentry.configureScope((scope) => {
    scope.setTag('requestId', requestId);
    scope.setContext('request', {
      url: request.url,
      method: request.method,
      userAgent: request.headers.get('user-agent'),
    });
  });
  
  // Log response time
  response.headers.set('x-response-time', \`\${Date.now() - startTime}ms\`);
  
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};`;

  const alertingExample = `// lib/alerting.ts
import * as Sentry from '@sentry/nextjs';
import { log } from './logger';

interface AlertConfig {
  threshold: number;
  timeWindow: number; // in minutes
  cooldown: number; // in minutes
}

class AlertManager {
  private errorCounts = new Map<string, number[]>();
  private lastAlertTime = new Map<string, number>();
  
  private configs: Record<string, AlertConfig> = {
    'high-error-rate': {
      threshold: 10,
      timeWindow: 5,
      cooldown: 30,
    },
    'database-errors': {
      threshold: 5,
      timeWindow: 2,
      cooldown: 15,
    },
    'api-failures': {
      threshold: 20,
      timeWindow: 10,
      cooldown: 60,
    },
  };
  
  trackError(type: string, error: Error) {
    const now = Date.now();
    const config = this.configs[type];
    
    if (!config) return;
    
    // Initialize or get existing error timestamps
    if (!this.errorCounts.has(type)) {
      this.errorCounts.set(type, []);
    }
    
    const timestamps = this.errorCounts.get(type)!;
    
    // Add current timestamp
    timestamps.push(now);
    
    // Remove timestamps outside the time window
    const windowStart = now - (config.timeWindow * 60 * 1000);
    const recentErrors = timestamps.filter(ts => ts >= windowStart);
    this.errorCounts.set(type, recentErrors);
    
    // Check if we should send an alert
    if (recentErrors.length >= config.threshold) {
      this.sendAlert(type, recentErrors.length, error);
    }
  }
  
  private sendAlert(type: string, errorCount: number, lastError: Error) {
    const now = Date.now();
    const lastAlert = this.lastAlertTime.get(type) || 0;
    const config = this.configs[type];
    
    // Check cooldown period
    if (now - lastAlert < config.cooldown * 60 * 1000) {
      return; // Still in cooldown
    }
    
    this.lastAlertTime.set(type, now);
    
    // Send alert to Sentry
    Sentry.captureMessage(
      \`High error rate detected: \${type}\`,
      {
        level: 'error',
        extra: {
          errorCount,
          timeWindow: config.timeWindow,
          lastError: lastError.message,
          stack: lastError.stack,
        },
      }
    );
    
    // Send to Slack/Discord webhook
    this.sendWebhookAlert(type, errorCount, lastError);
    
    log.error(\`Alert triggered: \${type}\`, lastError, {
      errorCount,
      timeWindow: config.timeWindow,
    });
  }
  
  private async sendWebhookAlert(type: string, errorCount: number, error: Error) {
    const webhookUrl = process.env.ALERT_WEBHOOK_URL;
    if (!webhookUrl) return;
    
    const payload = {
      text: \`🚨 Alert: High error rate detected\`,
      attachments: [
        {
          color: 'danger',
          fields: [
            {
              title: 'Error Type',
              value: type,
              short: true,
            },
            {
              title: 'Error Count',
              value: errorCount.toString(),
              short: true,
            },
            {
              title: 'Last Error',
              value: error.message,
              short: false,
            },
            {
              title: 'Environment',
              value: process.env.NODE_ENV || 'unknown',
              short: true,
            },
          ],
          ts: Math.floor(Date.now() / 1000),
        },
      ],
    };
    
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error('Failed to send webhook alert:', err);
    }
  }
}

export const alertManager = new AlertManager();`;

  const tabs = [
    { id: 'errorBoundaries', label: 'Error Boundaries', content: errorBoundariesExample },
    { id: 'sentrySetup', label: 'Sentry Setup', content: sentrySetupExample },
    { id: 'logging', label: 'Logging System', content: loggingExample },
    { id: 'performance', label: 'Performance Monitoring', content: performanceMonitoringExample },
    { id: 'healthCheck', label: 'Health Checks', content: healthCheckExample },
    { id: 'alerting', label: 'Alerting System', content: alertingExample },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <Link 
          href="/production-ecosystem" 
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Production Ecosystem
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Error Handling & Monitoring
        </h1>
        <p className="text-xl text-gray-600">
          Implement comprehensive error tracking, logging, and monitoring for production Next.js applications
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <LearningCard
          title="Error Boundaries"
          description="Catch and handle React errors gracefully with custom error boundaries"
          concepts={['React Error Boundaries', 'Error Fallbacks', 'Error Recovery', 'User Experience']}
        />
        <LearningCard
          title="Sentry Integration"
          description="Set up Sentry for comprehensive error tracking and performance monitoring"
          concepts={['Sentry SDK', 'Error Tracking', 'Performance Monitoring', 'Session Replay']}
        />
        <LearningCard
          title="Logging System"
          description="Implement structured logging with Winston and error correlation"
          concepts={['Winston Logger', 'Structured Logging', 'Log Levels', 'Error Correlation']}
        />
        <LearningCard
          title="Performance Monitoring"
          description="Monitor application performance and Web Vitals"
          concepts={['Web Vitals', 'Performance Metrics', 'Transaction Tracing', 'Custom Metrics']}
        />
        <LearningCard
          title="Health Checks"
          description="Implement health check endpoints for monitoring system status"
          concepts={['Health Endpoints', 'Database Checks', 'External API Monitoring', 'System Status']}
        />
        <LearningCard
          title="Alerting System"
          description="Set up intelligent alerting for critical errors and performance issues"
          concepts={['Error Rate Monitoring', 'Threshold Alerts', 'Webhook Integration', 'Alert Cooldowns']}
        />
      </div>

      {/* Interactive Tabs */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          <CodeBlock 
            code={tabs.find(tab => tab.id === activeTab)?.content || ''}
            language="typescript"
          />
        </div>
      </div>

      {/* Monitoring Best Practices */}
      <div className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Monitoring Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Error Tracking</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Set up error boundaries at component level</li>
              <li>• Use Sentry for automatic error capture</li>
              <li>• Include user context and breadcrumbs</li>
              <li>• Set up error rate alerts</li>
              <li>• Monitor error trends and patterns</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Performance Monitoring</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Track Core Web Vitals (LCP, FID, CLS)</li>
              <li>• Monitor API response times</li>
              <li>• Set up performance budgets</li>
              <li>• Track bundle size changes</li>
              <li>• Monitor database query performance</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Logging Strategy</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use structured logging with JSON format</li>
              <li>• Include correlation IDs for tracing</li>
              <li>• Set appropriate log levels</li>
              <li>• Rotate and archive log files</li>
              <li>• Centralize logs for analysis</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Alerting Guidelines</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Set meaningful alert thresholds</li>
              <li>• Implement alert cooldowns</li>
              <li>• Use escalation policies</li>
              <li>• Include actionable information</li>
              <li>• Test alert mechanisms regularly</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Common Pitfalls */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Common Monitoring Pitfalls</h3>
        <div className="space-y-3 text-red-700">
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Alert fatigue:</strong> Too many false positive alerts reduce response effectiveness</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Missing context:</strong> Errors without sufficient context are hard to debug</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Performance overhead:</strong> Excessive monitoring can impact application performance</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Data privacy:</strong> Logging sensitive user data violates privacy regulations</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Ignoring trends:</strong> Only reacting to alerts instead of analyzing trends</span>
          </div>
        </div>
      </div>
    </div>
  );
}