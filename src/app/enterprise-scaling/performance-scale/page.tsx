import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function PerformanceScalePage() {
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
            Performance at Scale
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Optimize for high-traffic applications with advanced performance patterns, load balancing, and scaling strategies.
          </p>
        </div>

        {/* Performance Metrics Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Performance Metrics & Targets
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Core Web Vitals</h3>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• <strong>LCP:</strong> {`< 2.5s`} (Largest Contentful Paint)</li>
                <li>• <strong>FID:</strong> {`< 100ms`} (First Input Delay)</li>
                <li>• <strong>CLS:</strong> {`< 0.1`} (Cumulative Layout Shift)</li>
                <li>• <strong>TTFB:</strong> {`< 800ms`} (Time to First Byte)</li>
              </ul>
            </div>
            
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Scalability Metrics</h3>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <li>• <strong>RPS:</strong> {`> 1000`} (Requests per Second)</li>
                <li>• <strong>Uptime:</strong> {`> 99.9%`} (Service Availability)</li>
                <li>• <strong>Error Rate:</strong> {`< 0.1%`} (Failed Requests)</li>
                <li>• <strong>Response Time:</strong> {`< 200ms`} (P95)</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Resource Efficiency</h3>
              <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-1">
                <li>• <strong>Memory:</strong> {`< 512MB`} per instance</li>
                <li>• <strong>CPU:</strong> {`< 70%`} average utilization</li>
                <li>• <strong>Bundle Size:</strong> {`< 200KB`} initial JS</li>
                <li>• <strong>Cache Hit:</strong> {`> 90%`} for static content</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Load Balancing Strategies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Load Balancing & Auto-scaling
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Horizontal Pod Autoscaler (Kubernetes)</h3>
          <CodeBlock 
            language="yaml"
            code={`# k8s/hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: nextjs-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: nextjs-app
  minReplicas: 3
  maxReplicas: 50
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
  # Custom metrics for scaling based on request rate
  - type: Pods
    pods:
      metric:
        name: requests_per_second
      target:
        type: AverageValue
        averageValue: "100"
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 10
        periodSeconds: 60
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
      - type: Percent
        value: 50
        periodSeconds: 60
      - type: Pods
        value: 5
        periodSeconds: 60`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Application Load Balancer Configuration</h3>
          <CodeBlock 
            language="yaml"
            code={`# AWS ALB with Terraform
resource "aws_lb" "nextjs_alb" {
  name               = "nextjs-app-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets           = var.public_subnet_ids

  enable_deletion_protection = true

  tags = {
    Environment = var.environment
    Application = "nextjs-app"
  }
}

# Target group with health checks
resource "aws_lb_target_group" "nextjs_tg" {
  name     = "nextjs-app-tg"
  port     = 3000
  protocol = "HTTP"
  vpc_id   = var.vpc_id
  
  target_type = "ip"

  health_check {
    enabled             = true
    healthy_threshold   = 2
    unhealthy_threshold = 3
    timeout             = 5
    interval            = 30
    path                = "/api/health"
    matcher             = "200"
    protocol            = "HTTP"
  }

  # Sticky sessions for stateful components
  stickiness {
    type            = "lb_cookie"
    cookie_duration = 86400
    enabled         = true
  }
}

# Listener with SSL termination
resource "aws_lb_listener" "nextjs_https" {
  load_balancer_arn = aws_lb.nextjs_alb.arn
  port              = "443"
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-TLS-1-2-2017-01"
  certificate_arn   = var.ssl_certificate_arn

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.nextjs_tg.arn
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Rate Limiting & Circuit Breaker</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/rate-limiter.ts
import { Redis } from 'ioredis';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyGenerator?: (req: Request) => string;
}

class RateLimiter {
  private redis: Redis;
  
  constructor() {
    this.redis = new Redis(process.env.REDIS_URL!);
  }
  
  async isAllowed(
    key: string, 
    config: RateLimitConfig
  ): Promise<{ allowed: boolean; remaining: number; resetTime: number }> {
    const now = Date.now();
    const window = Math.floor(now / config.windowMs);
    const redisKey = \`rate_limit:\${key}:\${window}\`;
    
    const pipeline = this.redis.pipeline();
    pipeline.incr(redisKey);
    pipeline.expire(redisKey, Math.ceil(config.windowMs / 1000));
    
    const results = await pipeline.exec();
    const count = results?.[0]?.[1] as number;
    
    const allowed = count <= config.maxRequests;
    const remaining = Math.max(0, config.maxRequests - count);
    const resetTime = (window + 1) * config.windowMs;
    
    return { allowed, remaining, resetTime };
  }
}

// Circuit breaker implementation
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  
  constructor(
    private failureThreshold = 5,
    private recoveryTimeout = 60000, // 1 minute
    private successThreshold = 2
  ) {}
  
  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.recoveryTimeout) {
        this.state = 'HALF_OPEN';
        this.failures = 0;
      } else {
        throw new Error('Circuit breaker is OPEN');
      }
    }
    
    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess() {
    if (this.state === 'HALF_OPEN') {
      this.failures = 0;
      this.state = 'CLOSED';
    }
  }
  
  private onFailure() {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.failureThreshold) {
      this.state = 'OPEN';
    }
  }
}

export const rateLimiter = new RateLimiter();
export { CircuitBreaker };`}
          />
        </div>

        {/* Database Optimization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Database Scaling & Optimization
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Connection Pooling</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/database.ts
import { Pool } from 'pg';
import { PrismaClient } from '@prisma/client';

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Maximum number of connections
  min: 5,  // Minimum number of connections
  idle: 10000, // Close connections after 10 seconds of inactivity
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
  maxUses: 7500, // Close connection after 7500 uses
});

// Prisma with connection pooling
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  // Connection pool configuration
  __internal: {
    engine: {
      connection_limit: 20,
      pool_timeout: 10,
    },
  },
});

// Read replica configuration
const readReplica = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_READ_REPLICA_URL,
    },
  },
});

// Smart query routing
export class DatabaseManager {
  static async read<T>(operation: (db: PrismaClient) => Promise<T>): Promise<T> {
    // Use read replica for read operations
    return operation(readReplica);
  }
  
  static async write<T>(operation: (db: PrismaClient) => Promise<T>): Promise<T> {
    // Use primary database for write operations
    return operation(prisma);
  }
  
  static async transaction<T>(
    operations: (db: PrismaClient) => Promise<T>
  ): Promise<T> {
    // Always use primary for transactions
    return prisma.$transaction(async (tx) => {
      return operations(tx as PrismaClient);
    });
  }
}

// Usage examples
export async function getUser(id: string) {
  return DatabaseManager.read(async (db) => {
    return db.user.findUnique({ where: { id } });
  });
}

export async function createUser(data: any) {
  return DatabaseManager.write(async (db) => {
    return db.user.create({ data });
  });
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Query Optimization</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/optimized-queries.ts
import { DatabaseManager } from './database';

// Efficient pagination with cursor-based approach
export async function getPaginatedPosts(
  cursor?: string,
  limit = 20
) {
  return DatabaseManager.read(async (db) => {
    const posts = await db.post.findMany({
      take: limit + 1, // Take one extra to check if there are more
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        excerpt: true,
        createdAt: true,
        author: {
          select: {
            name: true,
            avatar: true,
          },
        },
        _count: {
          select: {
            comments: true,
            likes: true,
          },
        },
      },
    });
    
    const hasMore = posts.length > limit;
    const items = hasMore ? posts.slice(0, -1) : posts;
    const nextCursor = hasMore ? items[items.length - 1].id : null;
    
    return {
      items,
      nextCursor,
      hasMore,
    };
  });
}

// Batch loading to avoid N+1 queries
export async function getPostsWithAuthors(postIds: string[]) {
  return DatabaseManager.read(async (db) => {
    // Single query instead of multiple
    const posts = await db.post.findMany({
      where: {
        id: {
          in: postIds,
        },
      },
      include: {
        author: true,
        tags: true,
      },
    });
    
    // Return in the same order as requested
    const postMap = new Map(posts.map(post => [post.id, post]));
    return postIds.map(id => postMap.get(id)).filter(Boolean);
  });
}

// Aggregation queries for analytics
export async function getPostAnalytics(timeRange: 'day' | 'week' | 'month') {
  const now = new Date();
  const startDate = new Date();
  
  switch (timeRange) {
    case 'day':
      startDate.setDate(now.getDate() - 1);
      break;
    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      break;
  }
  
  return DatabaseManager.read(async (db) => {
    const [totalPosts, totalViews, topPosts] = await Promise.all([
      // Total posts count
      db.post.count({
        where: {
          createdAt: {
            gte: startDate,
          },
        },
      }),
      
      // Total views aggregation
      db.post.aggregate({
        where: {
          createdAt: {
            gte: startDate,
          },
        },
        _sum: {
          views: true,
        },
      }),
      
      // Top posts by engagement
      db.post.findMany({
        where: {
          createdAt: {
            gte: startDate,
          },
        },
        orderBy: [
          { views: 'desc' },
          { likes: { _count: 'desc' } },
        ],
        take: 10,
        select: {
          id: true,
          title: true,
          views: true,
          _count: {
            select: {
              likes: true,
              comments: true,
            },
          },
        },
      }),
    ]);
    
    return {
      totalPosts,
      totalViews: totalViews._sum.views || 0,
      topPosts,
    };
  });
}`}
          />
        </div>

        {/* CDN & Edge Optimization */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🌍 CDN & Edge Optimization
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">CloudFront Configuration</h3>
          <CodeBlock 
            language="typescript"
            code={`// infrastructure/cloudfront.ts
import * as aws from '@pulumi/aws';

// CloudFront distribution for global content delivery
const distribution = new aws.cloudfront.Distribution('nextjs-cdn', {
  origins: [
    {
      domainName: 'your-app.vercel.app',
      originId: 'nextjs-origin',
      customOriginConfig: {
        httpPort: 80,
        httpsPort: 443,
        originProtocolPolicy: 'https-only',
        originSslProtocols: ['TLSv1.2'],
      },
    },
  ],
  
  defaultCacheBehavior: {
    targetOriginId: 'nextjs-origin',
    viewerProtocolPolicy: 'redirect-to-https',
    allowedMethods: ['DELETE', 'GET', 'HEAD', 'OPTIONS', 'PATCH', 'POST', 'PUT'],
    cachedMethods: ['GET', 'HEAD'],
    compress: true,
    
    // Cache policy for Next.js
    cachePolicyId: aws.cloudfront.CachePolicy.ManagedCachingOptimized,
    originRequestPolicyId: aws.cloudfront.OriginRequestPolicy.ManagedCORS_S3Origin,
    
    // Custom cache behaviors
    forwardedValues: {
      queryString: true,
      headers: ['Authorization', 'CloudFront-Forwarded-Proto'],
      cookies: {
        forward: 'whitelist',
        whitelistedNames: ['session-token', 'csrf-token'],
      },
    },
    
    // TTL settings
    minTtl: 0,
    defaultTtl: 86400, // 1 day
    maxTtl: 31536000,  // 1 year
  },
  
  orderedCacheBehaviors: [
    {
      pathPattern: '/api/*',
      targetOriginId: 'nextjs-origin',
      viewerProtocolPolicy: 'https-only',
      allowedMethods: ['DELETE', 'GET', 'HEAD', 'OPTIONS', 'PATCH', 'POST', 'PUT'],
      cachedMethods: ['GET', 'HEAD'],
      compress: true,
      
      // No caching for API routes
      cachePolicyId: aws.cloudfront.CachePolicy.ManagedCachingDisabled,
      originRequestPolicyId: aws.cloudfront.OriginRequestPolicy.ManagedAllViewer,
    },
    {
      pathPattern: '/_next/static/*',
      targetOriginId: 'nextjs-origin',
      viewerProtocolPolicy: 'https-only',
      allowedMethods: ['GET', 'HEAD'],
      cachedMethods: ['GET', 'HEAD'],
      compress: true,
      
      // Long-term caching for static assets
      forwardedValues: {
        queryString: false,
        cookies: { forward: 'none' },
      },
      minTtl: 31536000,  // 1 year
      defaultTtl: 31536000,
      maxTtl: 31536000,
    },
    {
      pathPattern: '/images/*',
      targetOriginId: 'nextjs-origin',
      viewerProtocolPolicy: 'https-only',
      allowedMethods: ['GET', 'HEAD'],
      cachedMethods: ['GET', 'HEAD'],
      compress: true,
      
      // Image optimization caching
      forwardedValues: {
        queryString: true, // For Next.js image optimization params
        cookies: { forward: 'none' },
      },
      minTtl: 86400,     // 1 day
      defaultTtl: 2592000, // 30 days
      maxTtl: 31536000,  // 1 year
    },
  ],
  
  restrictions: {
    geoRestriction: {
      restrictionType: 'none',
    },
  },
  
  viewerCertificate: {
    acmCertificateArn: 'arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012',
    sslSupportMethod: 'sni-only',
    minimumProtocolVersion: 'TLSv1.2_2021',
  },
  
  enabled: true,
  isIpv6Enabled: true,
  comment: 'Next.js application CDN',
  defaultRootObject: 'index.html',
  
  aliases: ['example.com', 'www.example.com'],
  
  tags: {
    Environment: 'production',
    Application: 'nextjs-app',
  },
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Edge Functions for Performance</h3>
          <CodeBlock 
            language="typescript"
            code={`// edge/geo-redirect.ts
import { NextRequest, NextResponse } from 'next/server';

// Geo-based routing for performance
export function middleware(request: NextRequest) {
  const country = request.geo?.country || 'US';
  const region = request.geo?.region || 'us-east-1';
  
  // Route to nearest edge location
  const edgeRouting = {
    'US': 'us-east-1.example.com',
    'CA': 'us-east-1.example.com',
    'GB': 'eu-west-1.example.com',
    'DE': 'eu-west-1.example.com',
    'FR': 'eu-west-1.example.com',
    'JP': 'ap-northeast-1.example.com',
    'AU': 'ap-southeast-2.example.com',
    'IN': 'ap-south-1.example.com',
  };
  
  const targetHost = edgeRouting[country] || edgeRouting['US'];
  
  // Only redirect if not already on the optimal edge
  if (request.headers.get('host') !== targetHost) {
    const url = request.nextUrl.clone();
    url.host = targetHost;
    return NextResponse.redirect(url);
  }
  
  // Add performance headers
  const response = NextResponse.next();
  response.headers.set('X-Edge-Location', region);
  response.headers.set('X-Country', country);
  
  return response;
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};

// edge/cache-control.ts
export function addCacheHeaders(request: NextRequest) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;
  
  // Static assets - long-term caching
  if (pathname.startsWith('/_next/static/')) {
    response.headers.set(
      'Cache-Control',
      'public, max-age=31536000, immutable'
    );
  }
  // Images - medium-term caching
  else if (pathname.startsWith('/images/') || pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
    response.headers.set(
      'Cache-Control',
      'public, max-age=2592000, s-maxage=31536000'
    );
  }
  // API routes - no caching
  else if (pathname.startsWith('/api/')) {
    response.headers.set(
      'Cache-Control',
      'no-cache, no-store, must-revalidate'
    );
  }
  // Pages - short-term caching
  else {
    response.headers.set(
      'Cache-Control',
      'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400'
    );
  }
  
  return response;
}`}
          />
        </div>

        {/* Performance Monitoring */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Real-time Performance Monitoring
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Performance Dashboard</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/performance-monitor.ts
import { Redis } from 'ioredis';

interface PerformanceMetric {
  name: string;
  value: number;
  timestamp: number;
  tags?: Record<string, string>;
}

class PerformanceMonitor {
  private redis: Redis;
  private metrics: PerformanceMetric[] = [];
  
  constructor() {
    this.redis = new Redis(process.env.REDIS_URL!);
  }
  
  // Record performance metrics
  async recordMetric(metric: PerformanceMetric) {
    const key = \`metrics:\${metric.name}\`;
    const data = JSON.stringify({
      value: metric.value,
      timestamp: metric.timestamp,
      tags: metric.tags,
    });
    
    // Store in Redis with TTL
    await this.redis.zadd(key, metric.timestamp, data);
    await this.redis.expire(key, 86400 * 7); // Keep for 7 days
    
    // Remove old data (keep last 1000 entries)
    await this.redis.zremrangebyrank(key, 0, -1001);
  }
  
  // Get metrics for dashboard
  async getMetrics(
    name: string,
    startTime: number,
    endTime: number
  ): Promise<PerformanceMetric[]> {
    const key = \`metrics:\${name}\`;
    const results = await this.redis.zrangebyscore(
      key,
      startTime,
      endTime,
      'WITHSCORES'
    );
    
    const metrics: PerformanceMetric[] = [];
    for (let i = 0; i < results.length; i += 2) {
      const data = JSON.parse(results[i]);
      const timestamp = parseInt(results[i + 1]);
      
      metrics.push({
        name,
        value: data.value,
        timestamp,
        tags: data.tags,
      });
    }
    
    return metrics;
  }
  
  // Calculate percentiles
  async getPercentiles(
    name: string,
    startTime: number,
    endTime: number,
    percentiles: number[] = [50, 90, 95, 99]
  ) {
    const metrics = await this.getMetrics(name, startTime, endTime);
    const values = metrics.map(m => m.value).sort((a, b) => a - b);
    
    const result: Record<string, number> = {};
    
    for (const p of percentiles) {
      const index = Math.ceil((p / 100) * values.length) - 1;
      result[\`p\${p}\`] = values[Math.max(0, index)] || 0;
    }
    
    return result;
  }
  
  // Real-time alerting
  async checkAlerts(metric: PerformanceMetric) {
    const alerts = [
      {
        name: 'high_response_time',
        condition: metric.name === 'response_time' && metric.value > 1000,
        message: \`High response time: \${metric.value}ms\`,
      },
      {
        name: 'high_error_rate',
        condition: metric.name === 'error_rate' && metric.value > 0.05,
        message: \`High error rate: \${(metric.value * 100).toFixed(2)}%\`,
      },
      {
        name: 'low_cache_hit_rate',
        condition: metric.name === 'cache_hit_rate' && metric.value < 0.8,
        message: \`Low cache hit rate: \${(metric.value * 100).toFixed(2)}%\`,
      },
    ];
    
    for (const alert of alerts) {
      if (alert.condition) {
        await this.sendAlert(alert.name, alert.message, metric);
      }
    }
  }
  
  private async sendAlert(
    alertName: string,
    message: string,
    metric: PerformanceMetric
  ) {
    // Implement your alerting logic here
    // Could be Slack, email, PagerDuty, etc.
    console.warn(\`ALERT [\${alertName}]: \${message}\`, metric);
    
    // Store alert to prevent spam
    const alertKey = \`alert:\${alertName}\`;
    const exists = await this.redis.exists(alertKey);
    
    if (!exists) {
      await this.redis.setex(alertKey, 300, '1'); // 5-minute cooldown
      
      // Send actual alert (webhook, email, etc.)
      if (process.env.SLACK_WEBHOOK_URL) {
        await fetch(process.env.SLACK_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: \`🚨 Performance Alert: \${message}\`,
            attachments: [
              {
                color: 'danger',
                fields: [
                  {
                    title: 'Metric',
                    value: metric.name,
                    short: true,
                  },
                  {
                    title: 'Value',
                    value: metric.value.toString(),
                    short: true,
                  },
                  {
                    title: 'Timestamp',
                    value: new Date(metric.timestamp).toISOString(),
                    short: true,
                  },
                ],
              },
            ],
          }),
        });
      }
    }
  }
}

export const performanceMonitor = new PerformanceMonitor();`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Performance at Scale Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Implement horizontal auto-scaling based on metrics</li>
                <li>• Use connection pooling for database connections</li>
                <li>• Implement proper caching strategies at all levels</li>
                <li>• Monitor Core Web Vitals and business metrics</li>
                <li>• Use CDN for global content delivery</li>
                <li>• Implement circuit breakers for external dependencies</li>
                <li>• Optimize database queries and use read replicas</li>
                <li>• Set up real-time alerting for performance issues</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Scale vertically without considering horizontal scaling</li>
                <li>• Ignore database connection limits and pooling</li>
                <li>• Cache everything without considering invalidation</li>
                <li>• Monitor only server metrics, ignore user experience</li>
                <li>• Serve all content from a single geographic location</li>
                <li>• Let external service failures cascade to your app</li>
                <li>• Use N+1 queries or inefficient database patterns</li>
                <li>• Wait for users to report performance issues</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚡ Performance Optimization Checklist</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Frontend</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Code splitting & lazy loading</li>
                  <li>• Image optimization</li>
                  <li>• Bundle size optimization</li>
                  <li>• Critical CSS inlining</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Backend</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Database query optimization</li>
                  <li>• Connection pooling</li>
                  <li>• Caching strategies</li>
                  <li>• Rate limiting</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Infrastructure</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Auto-scaling policies</li>
                  <li>• Load balancing</li>
                  <li>• CDN configuration</li>
                  <li>• Health checks</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}