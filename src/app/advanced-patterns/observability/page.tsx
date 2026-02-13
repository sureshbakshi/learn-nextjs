'use client';

import { useState, useEffect } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

interface TraceData {
  traceId: string;
  spanId: string;
  operation: string;
  duration: number;
  status: 'success' | 'error' | 'timeout';
  timestamp: number;
  tags: Record<string, string>;
}

interface MetricData {
  name: string;
  value: number;
  unit: string;
  timestamp: number;
  labels: Record<string, string>;
}

const openTelemetryExample = `// OpenTelemetry Integration for Next.js
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { JaegerExporter } from '@opentelemetry/exporter-jaeger';
import { PrometheusExporter } from '@opentelemetry/exporter-prometheus';
import { MeterProvider } from '@opentelemetry/sdk-metrics';
import { trace, metrics, context, SpanStatusCode } from '@opentelemetry/api';

// Initialize OpenTelemetry SDK
const sdk = new NodeSDK({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: 'nextjs-app',
    [SemanticResourceAttributes.SERVICE_VERSION]: '1.0.0',
    [SemanticResourceAttributes.DEPLOYMENT_ENVIRONMENT]: process.env.NODE_ENV,
  }),
  traceExporter: new JaegerExporter({
    endpoint: process.env.JAEGER_ENDPOINT || 'http://localhost:14268/api/traces',
  }),
  instrumentations: [getNodeAutoInstrumentations({
    '@opentelemetry/instrumentation-fs': {
      enabled: false, // Disable noisy file system instrumentation
    },
  })],
});

// Initialize metrics
const meterProvider = new MeterProvider({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: 'nextjs-app',
  }),
  readers: [new PrometheusExporter({
    port: 9090,
  })],
});

metrics.setGlobalMeterProvider(meterProvider);
sdk.start();

// Custom instrumentation utilities
class Instrumentation {
  private static tracer = trace.getTracer('nextjs-app');
  private static meter = metrics.getMeter('nextjs-app');
  
  // Counters
  private static requestCounter = this.meter.createCounter('http_requests_total', {
    description: 'Total number of HTTP requests',
  });
  
  private static errorCounter = this.meter.createCounter('http_errors_total', {
    description: 'Total number of HTTP errors',
  });
  
  // Histograms
  private static requestDuration = this.meter.createHistogram('http_request_duration_ms', {
    description: 'HTTP request duration in milliseconds',
  });
  
  private static dbQueryDuration = this.meter.createHistogram('db_query_duration_ms', {
    description: 'Database query duration in milliseconds',
  });

  // Trace API requests
  static async traceApiRequest<T>(
    operationName: string,
    operation: () => Promise<T>,
    attributes?: Record<string, string>
  ): Promise<T> {
    const span = this.tracer.startSpan(operationName, {
      attributes: {
        'http.method': 'GET',
        'http.url': '/api/example',
        ...attributes,
      },
    });

    const startTime = Date.now();
    
    try {
      const result = await operation();
      
      span.setStatus({ code: SpanStatusCode.OK });
      span.setAttributes({
        'http.status_code': 200,
        'operation.success': true,
      });
      
      // Record metrics
      this.requestCounter.add(1, { status: 'success', operation: operationName });
      this.requestDuration.record(Date.now() - startTime, { operation: operationName });
      
      return result;
    } catch (error) {
      span.recordException(error as Error);
      span.setStatus({ 
        code: SpanStatusCode.ERROR, 
        message: (error as Error).message 
      });
      
      // Record error metrics
      this.errorCounter.add(1, { operation: operationName, error_type: (error as Error).name });
      this.requestDuration.record(Date.now() - startTime, { 
        operation: operationName, 
        status: 'error' 
      });
      
      throw error;
    } finally {
      span.end();
    }
  }

  // Trace database operations
  static async traceDbOperation<T>(
    query: string,
    operation: () => Promise<T>
  ): Promise<T> {
    const span = this.tracer.startSpan('db.query', {
      attributes: {
        'db.system': 'postgresql',
        'db.statement': query,
        'db.operation': 'SELECT',
      },
    });

    const startTime = Date.now();
    
    try {
      const result = await operation();
      span.setStatus({ code: SpanStatusCode.OK });
      
      this.dbQueryDuration.record(Date.now() - startTime, { 
        query_type: 'SELECT',
        status: 'success'
      });
      
      return result;
    } catch (error) {
      span.recordException(error as Error);
      span.setStatus({ code: SpanStatusCode.ERROR, message: (error as Error).message });
      
      this.dbQueryDuration.record(Date.now() - startTime, { 
        query_type: 'SELECT',
        status: 'error'
      });
      
      throw error;
    } finally {
      span.end();
    }
  }

  // Create custom spans
  static async trace<T>(
    name: string,
    operation: (span: any) => Promise<T>,
    attributes?: Record<string, string>
  ): Promise<T> {
    const span = this.tracer.startSpan(name, { attributes });
    
    try {
      return await operation(span);
    } catch (error) {
      span.recordException(error as Error);
      span.setStatus({ code: SpanStatusCode.ERROR, message: (error as Error).message });
      throw error;
    } finally {
      span.end();
    }
  }
}`;

const distributedTracingExample = `// Distributed Tracing Across Services
import { trace, context, propagation } from '@opentelemetry/api';
import { NextRequest, NextResponse } from 'next/server';

// Middleware for trace propagation
export function middleware(request: NextRequest) {
  // Extract trace context from incoming headers
  const activeContext = propagation.extract(context.active(), request.headers);
  
  return context.with(activeContext, () => {
    const tracer = trace.getTracer('nextjs-middleware');
    const span = tracer.startSpan('middleware.request', {
      attributes: {
        'http.method': request.method,
        'http.url': request.url,
        'http.user_agent': request.headers.get('user-agent') || '',
      },
    });

    // Add trace ID to response headers for debugging
    const response = NextResponse.next();
    const spanContext = span.spanContext();
    
    if (spanContext.traceId) {
      response.headers.set('X-Trace-Id', spanContext.traceId);
    }

    span.end();
    return response;
  });
}

// API Route with distributed tracing
export async function GET(request: NextRequest) {
  return await Instrumentation.traceApiRequest(
    'api.users.get',
    async () => {
      // Extract user ID from request
      const userId = request.nextUrl.searchParams.get('userId');
      
      if (!userId) {
        throw new Error('Missing userId parameter');
      }

      // Trace database call
      const user = await Instrumentation.traceDbOperation(
        'SELECT * FROM users WHERE id = $1',
        async () => {
          // Simulate database call
          return await fetchUserFromDatabase(userId);
        }
      );

      // Trace external API call
      const preferences = await Instrumentation.trace(
        'external.preferences.fetch',
        async (span) => {
          span.setAttributes({
            'external.service': 'preferences-api',
            'user.id': userId,
          });
          
          // Propagate trace context to external service
          const headers: Record<string, string> = {};
          propagation.inject(context.active(), headers);
          
          const response = await fetch(\`https://preferences-api.com/users/\${userId}\`, {
            headers: {
              ...headers,
              'Content-Type': 'application/json',
            },
          });
          
          if (!response.ok) {
            throw new Error(\`Preferences API error: \${response.status}\`);
          }
          
          return await response.json();
        }
      );

      return NextResponse.json({
        user,
        preferences,
        traceId: trace.getActiveSpan()?.spanContext().traceId,
      });
    },
    {
      'api.endpoint': '/api/users',
      'user.id': request.nextUrl.searchParams.get('userId') || 'unknown',
    }
  );
}`;

const metricsCollectionExample = `// Advanced Metrics Collection
import { metrics } from '@opentelemetry/api';
import { MeterProvider } from '@opentelemetry/sdk-metrics';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';

class ApplicationMetrics {
  private static meter = metrics.getMeter('nextjs-app-metrics');
  
  // Business metrics
  private static userRegistrations = this.meter.createCounter('user_registrations_total', {
    description: 'Total number of user registrations',
  });
  
  private static orderValue = this.meter.createHistogram('order_value_usd', {
    description: 'Order value in USD',
  });
  
  private static activeUsers = this.meter.createUpDownCounter('active_users_current', {
    description: 'Current number of active users',
  });
  
  // Performance metrics
  private static pageLoadTime = this.meter.createHistogram('page_load_time_ms', {
    description: 'Page load time in milliseconds',
  });
  
  private static apiResponseTime = this.meter.createHistogram('api_response_time_ms', {
    description: 'API response time in milliseconds',
  });
  
  // Error metrics
  private static errorRate = this.meter.createCounter('errors_total', {
    description: 'Total number of errors',
  });
  
  // Custom gauge for real-time metrics
  private static memoryUsage = this.meter.createObservableGauge('memory_usage_bytes', {
    description: 'Memory usage in bytes',
  });

  static init() {
    // Register observable metrics
    this.memoryUsage.addCallback((result) => {
      const memUsage = process.memoryUsage();
      result.observe(memUsage.heapUsed, { type: 'heap_used' });
      result.observe(memUsage.heapTotal, { type: 'heap_total' });
      result.observe(memUsage.rss, { type: 'rss' });
    });
  }

  // Business metric methods
  static recordUserRegistration(source: string, userType: string) {
    this.userRegistrations.add(1, {
      source,
      user_type: userType,
    });
  }

  static recordOrderValue(value: number, currency: string, category: string) {
    this.orderValue.record(value, {
      currency,
      category,
    });
  }

  static updateActiveUsers(delta: number, userType: string) {
    this.activeUsers.add(delta, {
      user_type: userType,
    });
  }

  // Performance metric methods
  static recordPageLoad(page: string, duration: number, userAgent: string) {
    this.pageLoadTime.record(duration, {
      page,
      user_agent: userAgent,
    });
  }

  static recordApiResponse(endpoint: string, method: string, duration: number, status: number) {
    this.apiResponseTime.record(duration, {
      endpoint,
      method,
      status: status.toString(),
    });
  }

  // Error metric methods
  static recordError(errorType: string, component: string, severity: string) {
    this.errorRate.add(1, {
      error_type: errorType,
      component,
      severity,
    });
  }
}

// Initialize metrics
ApplicationMetrics.init();

// Usage in API routes
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const body = await request.json();
    
    // Process user registration
    const user = await createUser(body);
    
    // Record business metrics
    ApplicationMetrics.recordUserRegistration('web', body.userType);
    ApplicationMetrics.updateActiveUsers(1, body.userType);
    
    // Record performance metrics
    ApplicationMetrics.recordApiResponse(
      '/api/users',
      'POST',
      Date.now() - startTime,
      201
    );
    
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    // Record error metrics
    ApplicationMetrics.recordError(
      (error as Error).name,
      'user-registration',
      'high'
    );
    
    ApplicationMetrics.recordApiResponse(
      '/api/users',
      'POST',
      Date.now() - startTime,
      500
    );
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}`;

const alertingExample = `// Intelligent Alerting System
import { metrics } from '@opentelemetry/api';

interface AlertRule {
  name: string;
  metric: string;
  condition: 'greater_than' | 'less_than' | 'equals';
  threshold: number;
  duration: number; // in seconds
  severity: 'low' | 'medium' | 'high' | 'critical';
  channels: string[];
}

interface Alert {
  id: string;
  rule: AlertRule;
  value: number;
  timestamp: number;
  status: 'firing' | 'resolved';
  description: string;
}

class AlertManager {
  private rules: AlertRule[] = [];
  private activeAlerts: Map<string, Alert> = new Map();
  private metricHistory: Map<string, number[]> = new Map();
  
  constructor() {
    this.setupDefaultRules();
    this.startMonitoring();
  }

  private setupDefaultRules() {
    this.rules = [
      {
        name: 'High Error Rate',
        metric: 'error_rate_percent',
        condition: 'greater_than',
        threshold: 5, // 5%
        duration: 300, // 5 minutes
        severity: 'high',
        channels: ['slack', 'email']
      },
      {
        name: 'Low Cache Hit Rate',
        metric: 'cache_hit_rate_percent',
        condition: 'less_than',
        threshold: 80, // 80%
        duration: 600, // 10 minutes
        severity: 'medium',
        channels: ['slack']
      },
      {
        name: 'High Response Time',
        metric: 'api_response_time_p95',
        condition: 'greater_than',
        threshold: 1000, // 1 second
        duration: 180, // 3 minutes
        severity: 'high',
        channels: ['slack', 'pagerduty']
      },
      {
        name: 'Memory Usage Critical',
        metric: 'memory_usage_percent',
        condition: 'greater_than',
        threshold: 90, // 90%
        duration: 60, // 1 minute
        severity: 'critical',
        channels: ['slack', 'email', 'pagerduty']
      }
    ];
  }

  private startMonitoring() {
    setInterval(() => {
      this.evaluateRules();
    }, 30000); // Check every 30 seconds
  }

  private async evaluateRules() {
    for (const rule of this.rules) {
      const currentValue = await this.getMetricValue(rule.metric);
      this.updateMetricHistory(rule.metric, currentValue);
      
      const shouldAlert = this.evaluateCondition(rule, currentValue);
      const alertId = \`\${rule.name}:\${rule.metric}\`;
      
      if (shouldAlert && !this.activeAlerts.has(alertId)) {
        // New alert
        const alert: Alert = {
          id: alertId,
          rule,
          value: currentValue,
          timestamp: Date.now(),
          status: 'firing',
          description: this.generateAlertDescription(rule, currentValue)
        };
        
        this.activeAlerts.set(alertId, alert);
        await this.sendAlert(alert);
      } else if (!shouldAlert && this.activeAlerts.has(alertId)) {
        // Resolve alert
        const alert = this.activeAlerts.get(alertId)!;
        alert.status = 'resolved';
        alert.timestamp = Date.now();
        
        await this.sendResolution(alert);
        this.activeAlerts.delete(alertId);
      }
    }
  }

  private evaluateCondition(rule: AlertRule, value: number): boolean {
    const history = this.metricHistory.get(rule.metric) || [];
    
    // Check if condition has been true for the required duration
    const requiredSamples = Math.ceil(rule.duration / 30); // 30-second intervals
    const recentSamples = history.slice(-requiredSamples);
    
    if (recentSamples.length < requiredSamples) {
      return false; // Not enough data
    }
    
    return recentSamples.every(sample => {
      switch (rule.condition) {
        case 'greater_than':
          return sample > rule.threshold;
        case 'less_than':
          return sample < rule.threshold;
        case 'equals':
          return sample === rule.threshold;
        default:
          return false;
      }
    });
  }

  private async getMetricValue(metricName: string): Promise<number> {
    // In a real implementation, this would query your metrics backend
    // For demo purposes, we'll simulate some values
    switch (metricName) {
      case 'error_rate_percent':
        return Math.random() * 10; // 0-10%
      case 'cache_hit_rate_percent':
        return 70 + Math.random() * 30; // 70-100%
      case 'api_response_time_p95':
        return 200 + Math.random() * 1500; // 200-1700ms
      case 'memory_usage_percent':
        return 60 + Math.random() * 40; // 60-100%
      default:
        return 0;
    }
  }

  private updateMetricHistory(metric: string, value: number) {
    const history = this.metricHistory.get(metric) || [];
    history.push(value);
    
    // Keep only last 100 samples
    if (history.length > 100) {
      history.shift();
    }
    
    this.metricHistory.set(metric, history);
  }

  private generateAlertDescription(rule: AlertRule, value: number): string {
    return \`\${rule.name}: \${rule.metric} is \${value.toFixed(2)} (threshold: \${rule.threshold})\`;
  }

  private async sendAlert(alert: Alert) {
    for (const channel of alert.rule.channels) {
      switch (channel) {
        case 'slack':
          await this.sendSlackAlert(alert);
          break;
        case 'email':
          await this.sendEmailAlert(alert);
          break;
        case 'pagerduty':
          await this.sendPagerDutyAlert(alert);
          break;
      }
    }
  }

  private async sendResolution(alert: Alert) {
    // Send resolution notifications
  }

  private async sendSlackAlert(alert: Alert) {
    // Implementation for Slack notifications
  }

  private async sendEmailAlert(alert: Alert) {
    // Implementation for email notifications
  }

  private async sendPagerDutyAlert(alert: Alert) {
    // Implementation for PagerDuty notifications
  }

  getActiveAlerts(): Alert[] {
    return Array.from(this.activeAlerts.values());
  }
}

// Initialize alert manager
const alertManager = new AlertManager();
export { alertManager };`;

export default function ObservabilityPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [traceData, setTraceData] = useState<TraceData[]>([
    {
      traceId: 'trace-123456789',
      spanId: 'span-abc123',
      operation: 'GET /api/users',
      duration: 245,
      status: 'success',
      timestamp: Date.now() - 300000,
      tags: { 'http.method': 'GET', 'user.id': '123' }
    },
    {
      traceId: 'trace-987654321',
      spanId: 'span-def456',
      operation: 'db.query',
      duration: 89,
      status: 'success',
      timestamp: Date.now() - 180000,
      tags: { 'db.system': 'postgresql', 'db.operation': 'SELECT' }
    },
    {
      traceId: 'trace-456789123',
      spanId: 'span-ghi789',
      operation: 'external.api.call',
      duration: 1250,
      status: 'error',
      timestamp: Date.now() - 120000,
      tags: { 'external.service': 'payment-api', 'error.type': 'timeout' }
    }
  ]);

  const [metrics, setMetrics] = useState<MetricData[]>([
    {
      name: 'http_requests_total',
      value: 1547,
      unit: 'requests',
      timestamp: Date.now(),
      labels: { status: 'success', method: 'GET' }
    },
    {
      name: 'http_request_duration_ms',
      value: 245.5,
      unit: 'milliseconds',
      timestamp: Date.now(),
      labels: { endpoint: '/api/users', percentile: 'p95' }
    },
    {
      name: 'memory_usage_bytes',
      value: 134217728,
      unit: 'bytes',
      timestamp: Date.now(),
      labels: { type: 'heap_used' }
    }
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'opentelemetry', label: 'OpenTelemetry' },
    { id: 'distributed-tracing', label: 'Distributed Tracing' },
    { id: 'metrics', label: 'Metrics Collection' },
    { id: 'alerting', label: 'Alerting' },
    { id: 'dashboard', label: 'Live Dashboard' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'timeout': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const simulateTrace = () => {
    const newTrace: TraceData = {
      traceId: `trace-${Date.now()}`,
      spanId: `span-${Math.random().toString(36).substr(2, 9)}`,
      operation: ['GET /api/products', 'POST /api/orders', 'db.query', 'cache.get'][Math.floor(Math.random() * 4)],
      duration: Math.floor(Math.random() * 1000) + 50,
      status: Math.random() > 0.8 ? 'error' : 'success',
      timestamp: Date.now(),
      tags: {
        'service.name': 'nextjs-app',
        'operation.type': 'http'
      }
    };
    setTraceData(prev => [newTrace, ...prev.slice(0, 9)]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Production Observability
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          OpenTelemetry, distributed tracing, metrics collection, and intelligent alerting for production applications.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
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
              Observability Stack
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔍</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Tracing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Distributed request tracing with OpenTelemetry</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Metrics</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Real-time performance and business metrics</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📄</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Logging</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Structured logging with correlation IDs</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🚨</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Alerting</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Intelligent alerting with multiple channels</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Benefits</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Faster incident resolution</li>
                <li>• Proactive issue detection</li>
                <li>• Performance optimization insights</li>
                <li>• Better user experience monitoring</li>
                <li>• Compliance and audit trails</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Key Metrics</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Request latency (p50, p95, p99)</li>
                <li>• Error rates and types</li>
                <li>• Throughput and concurrency</li>
                <li>• Resource utilization</li>
                <li>• Business KPIs</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tools Integration</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Jaeger for tracing</li>
                <li>• Prometheus for metrics</li>
                <li>• Grafana for dashboards</li>
                <li>• ELK Stack for logging</li>
                <li>• PagerDuty for alerting</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'opentelemetry' && (
        <div className="space-y-6">
          <CodeBlock
            code={openTelemetryExample}
            language="typescript"
            title="OpenTelemetry Setup and Instrumentation"
          />
        </div>
      )}

      {selectedTab === 'distributed-tracing' && (
        <div className="space-y-6">
          <CodeBlock
            code={distributedTracingExample}
            language="typescript"
            title="Distributed Tracing Implementation"
          />
        </div>
      )}

      {selectedTab === 'metrics' && (
        <div className="space-y-6">
          <CodeBlock
            code={metricsCollectionExample}
            language="typescript"
            title="Advanced Metrics Collection"
          />
        </div>
      )}

      {selectedTab === 'alerting' && (
        <div className="space-y-6">
          <CodeBlock
            code={alertingExample}
            language="typescript"
            title="Intelligent Alerting System"
          />
        </div>
      )}

      {selectedTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Traces Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Traces</h3>
                <button
                  onClick={simulateTrace}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  Simulate Trace
                </button>
              </div>
              <div className="space-y-3">
                {traceData.slice(0, 5).map((trace, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-xs font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {trace.traceId.substring(0, 16)}...
                      </code>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(trace.status)}`}>
                        {trace.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-900 dark:text-white font-medium mb-1">
                      {trace.operation}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Duration: {trace.duration}ms • {new Date(trace.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Live Metrics</h3>
              <div className="space-y-4">
                {metrics.map((metric, index) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {metric.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {metric.unit}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                      {metric.name.includes('bytes') 
                        ? `${(metric.value / 1024 / 1024).toFixed(1)}MB`
                        : metric.value.toLocaleString()
                      }
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {Object.entries(metric.labels).map(([key, value]) => (
                        <span key={key} className="mr-2">
                          {key}: {value}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Health Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">System Health Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">99.9%</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">245ms</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Avg Response</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">0.1%</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Error Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">1.2K</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Req/min</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}