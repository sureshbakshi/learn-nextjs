'use client';

import { useState, useEffect } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

interface CacheMetrics {
  hits: number;
  misses: number;
  size: number;
  evictions: number;
}

interface CacheEntry {
  key: string;
  value: any;
  timestamp: number;
  ttl: number;
  hitCount: number;
  layer: 'memory' | 'redis' | 'cdn';
}

const multiLayerCacheExample = `// Multi-Layer Cache Implementation
import { Redis } from 'ioredis';
import { LRUCache } from 'lru-cache';

interface CacheOptions {
  memoryTTL?: number;
  redisTTL?: number;
  cdnTTL?: number;
  maxMemorySize?: number;
}

class MultiLayerCache {
  private memoryCache: LRUCache<string, any>;
  private redis: Redis;
  private metrics: Map<string, CacheMetrics>;

  constructor(options: CacheOptions = {}) {
    // L1: Memory Cache (fastest)
    this.memoryCache = new LRUCache({
      max: options.maxMemorySize || 1000,
      ttl: options.memoryTTL || 5 * 60 * 1000, // 5 minutes
      updateAgeOnGet: true,
      allowStale: false
    });

    // L2: Redis Cache (shared across instances)
    this.redis = new Redis({
      host: process.env.REDIS_HOST,
      port: parseInt(process.env.REDIS_PORT || '6379'),
      retryDelayOnFailover: 100,
      enableReadyCheck: false,
      maxRetriesPerRequest: 3,
    });

    this.metrics = new Map();
  }

  async get<T>(key: string): Promise<T | null> {
    const startTime = performance.now();
    
    try {
      // L1: Check memory cache first
      const memoryResult = this.memoryCache.get(key);
      if (memoryResult !== undefined) {
        this.recordHit(key, 'memory', performance.now() - startTime);
        return memoryResult;
      }

      // L2: Check Redis cache
      const redisResult = await this.redis.get(key);
      if (redisResult) {
        const parsed = JSON.parse(redisResult);
        // Populate memory cache for next time
        this.memoryCache.set(key, parsed);
        this.recordHit(key, 'redis', performance.now() - startTime);
        return parsed;
      }

      this.recordMiss(key, performance.now() - startTime);
      return null;
    } catch (error) {
      console.error(\`Cache get error for key \${key}:\`, error);
      this.recordMiss(key, performance.now() - startTime);
      return null;
    }
  }

  async set<T>(key: string, value: T, options?: {
    memoryTTL?: number;
    redisTTL?: number;
    tags?: string[];
  }): Promise<void> {
    try {
      // Set in memory cache
      this.memoryCache.set(key, value, {
        ttl: options?.memoryTTL || 5 * 60 * 1000
      });

      // Set in Redis with metadata
      const cacheEntry = {
        value,
        timestamp: Date.now(),
        tags: options?.tags || []
      };
      
      await this.redis.setex(
        key, 
        options?.redisTTL || 300, // 5 minutes
        JSON.stringify(cacheEntry)
      );

      // Add to tag index for invalidation
      if (options?.tags) {
        for (const tag of options.tags) {
          await this.redis.sadd(\`tag:\${tag}\`, key);
        }
      }
    } catch (error) {
      console.error(\`Cache set error for key \${key}:\`, error);
    }
  }

  async invalidateByTag(tag: string): Promise<void> {
    try {
      const keys = await this.redis.smembers(\`tag:\${tag}\`);
      if (keys.length > 0) {
        // Remove from both caches
        for (const key of keys) {
          this.memoryCache.delete(key);
        }
        await this.redis.del(...keys);
        await this.redis.del(\`tag:\${tag}\`);
      }
    } catch (error) {
      console.error(\`Cache invalidation error for tag \${tag}:\`, error);
    }
  }

  private recordHit(key: string, layer: string, duration: number) {
    // Record metrics for monitoring
  }

  private recordMiss(key: string, duration: number) {
    // Record metrics for monitoring
  }

  getMetrics(): Map<string, CacheMetrics> {
    return this.metrics;
  }
}`;

const cdnCacheExample = `// CDN Cache Integration with Cloudflare
import { NextRequest, NextResponse } from 'next/server';

interface CDNCacheOptions {
  ttl: number;
  staleWhileRevalidate?: number;
  cacheKey?: string;
  tags?: string[];
  bypassCache?: boolean;
}

class CDNCacheManager {
  private static readonly CACHE_CONTROL_HEADER = 'Cache-Control';
  private static readonly CDN_CACHE_TAG_HEADER = 'Cache-Tag';
  private static readonly CLOUDFLARE_CACHE_HEADER = 'CF-Cache-Status';

  static setCacheHeaders(response: NextResponse, options: CDNCacheOptions): NextResponse {
    if (options.bypassCache) {
      response.headers.set(this.CACHE_CONTROL_HEADER, 'no-cache, no-store, must-revalidate');
      return response;
    }

    const cacheControl = this.buildCacheControl(options);
    response.headers.set(this.CACHE_CONTROL_HEADER, cacheControl);

    if (options.tags) {
      response.headers.set(this.CDN_CACHE_TAG_HEADER, options.tags.join(','));
    }

    // Cloudflare-specific headers
    response.headers.set('CF-Cache-Level', 'aggressive');
    response.headers.set('CF-Edge-Cache', 'cache,platform=cf');

    return response;
  }

  private static buildCacheControl(options: CDNCacheOptions): string {
    const directives = ['public'];
    
    directives.push(\`max-age=\${options.ttl}\`);
    
    if (options.staleWhileRevalidate) {
      directives.push(\`stale-while-revalidate=\${options.staleWhileRevalidate}\`);
    }

    return directives.join(', ');
  }

  static async purgeCache(tags: string[]): Promise<boolean> {
    try {
      const response = await fetch(
        \`https://api.cloudflare.com/client/v4/zones/\${process.env.CLOUDFLARE_ZONE_ID}/purge_cache\`,
        {
          method: 'POST',
          headers: {
            'Authorization': \`Bearer \${process.env.CLOUDFLARE_API_TOKEN}\`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ tags }),
        }
      );

      return response.ok;
    } catch (error) {
      console.error('CDN cache purge failed:', error);
      return false;
    }
  }

  static getCacheStatus(request: NextRequest): string | null {
    return request.headers.get(this.CLOUDFLARE_CACHE_HEADER);
  }
}

// Usage in API Route
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
  }

  try {
    const cacheKey = \`user-profile:\${userId}\`;
    const cache = new MultiLayerCache();
    
    // Try cache first
    let userProfile = await cache.get(cacheKey);
    
    if (!userProfile) {
      // Fetch from database
      userProfile = await fetchUserProfile(userId);
      
      // Cache with tags for invalidation
      await cache.set(cacheKey, userProfile, {
        memoryTTL: 2 * 60 * 1000,  // 2 minutes
        redisTTL: 10 * 60,         // 10 minutes
        tags: ['user', \`user:\${userId}\`]
      });
    }

    const response = NextResponse.json(userProfile);
    
    // Set CDN cache headers
    return CDNCacheManager.setCacheHeaders(response, {
      ttl: 300,                    // 5 minutes
      staleWhileRevalidate: 600,   // 10 minutes
      tags: ['user', \`user:\${userId}\`]
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}`;

const cacheInvalidationExample = `// Advanced Cache Invalidation Patterns
import { NextRequest, NextResponse } from 'next/server';

class CacheInvalidationManager {
  private cache: MultiLayerCache;
  private cdnManager: CDNCacheManager;
  private invalidationQueue: Array<{ tags: string[]; timestamp: number }>;

  constructor() {
    this.cache = new MultiLayerCache();
    this.cdnManager = new CDNCacheManager();
    this.invalidationQueue = [];
  }

  // Immediate invalidation for critical updates
  async invalidateImmediate(tags: string[]): Promise<void> {
    await Promise.all([
      this.cache.invalidateByTag(tags[0]), // Assuming single tag for demo
      CDNCacheManager.purgeCache(tags)
    ]);
  }

  // Batch invalidation for performance
  async invalidateBatch(tags: string[]): Promise<void> {
    this.invalidationQueue.push({
      tags,
      timestamp: Date.now()
    });

    // Process queue every 30 seconds
    if (this.invalidationQueue.length === 1) {
      setTimeout(() => this.processInvalidationQueue(), 30000);
    }
  }

  private async processInvalidationQueue(): Promise<void> {
    if (this.invalidationQueue.length === 0) return;

    const allTags = new Set<string>();
    this.invalidationQueue.forEach(item => {
      item.tags.forEach(tag => allTags.add(tag));
    });

    await Promise.all([
      ...Array.from(allTags).map(tag => this.cache.invalidateByTag(tag)),
      CDNCacheManager.purgeCache(Array.from(allTags))
    ]);

    this.invalidationQueue = [];
  }

  // Time-based invalidation
  async scheduleInvalidation(tags: string[], delay: number): Promise<void> {
    setTimeout(async () => {
      await this.invalidateImmediate(tags);
    }, delay);
  }

  // Conditional invalidation based on data changes
  async conditionalInvalidate(condition: () => Promise<boolean>, tags: string[]): Promise<void> {
    if (await condition()) {
      await this.invalidateImmediate(tags);
    }
  }
}

// Usage in Server Actions
export async function updateUserProfile(userId: string, data: any) {
  'use server';
  
  try {
    // Update database
    await updateUserInDatabase(userId, data);
    
    // Invalidate related caches
    const invalidationManager = new CacheInvalidationManager();
    await invalidationManager.invalidateImmediate([
      'user',
      \`user:\${userId}\`,
      'user-list'
    ]);
    
    return { success: true };
  } catch (error) {
    throw new Error('Failed to update user profile');
  }
}`;

const cacheMonitoringExample = `// Cache Performance Monitoring
import { EventEmitter } from 'events';

interface CacheEvent {
  type: 'hit' | 'miss' | 'set' | 'eviction' | 'error';
  key: string;
  layer: 'memory' | 'redis' | 'cdn';
  duration: number;
  size?: number;
  error?: Error;
}

class CacheMonitor extends EventEmitter {
  private metrics: Map<string, CacheMetrics>;
  private alertThresholds: {
    hitRateThreshold: number;
    latencyThreshold: number;
    errorRateThreshold: number;
  };

  constructor() {
    super();
    this.metrics = new Map();
    this.alertThresholds = {
      hitRateThreshold: 0.8,  // 80% hit rate
      latencyThreshold: 100,  // 100ms
      errorRateThreshold: 0.05 // 5% error rate
    };
  }

  recordEvent(event: CacheEvent): void {
    const key = \`\${event.layer}:\${event.key}\`;
    const metrics = this.metrics.get(key) || {
      hits: 0,
      misses: 0,
      size: 0,
      evictions: 0
    };

    switch (event.type) {
      case 'hit':
        metrics.hits++;
        break;
      case 'miss':
        metrics.misses++;
        break;
      case 'eviction':
        metrics.evictions++;
        break;
    }

    this.metrics.set(key, metrics);
    this.checkAlerts(key, metrics, event);
  }

  private checkAlerts(key: string, metrics: CacheMetrics, event: CacheEvent): void {
    const hitRate = metrics.hits / (metrics.hits + metrics.misses);
    
    if (hitRate < this.alertThresholds.hitRateThreshold) {
      this.emit('alert', {
        type: 'low-hit-rate',
        key,
        value: hitRate,
        threshold: this.alertThresholds.hitRateThreshold
      });
    }

    if (event.duration > this.alertThresholds.latencyThreshold) {
      this.emit('alert', {
        type: 'high-latency',
        key,
        value: event.duration,
        threshold: this.alertThresholds.latencyThreshold
      });
    }
  }

  getMetrics(): Record<string, CacheMetrics> {
    return Object.fromEntries(this.metrics);
  }

  getHitRate(layer?: string): number {
    let totalHits = 0;
    let totalRequests = 0;

    for (const [key, metrics] of this.metrics) {
      if (!layer || key.startsWith(layer)) {
        totalHits += metrics.hits;
        totalRequests += metrics.hits + metrics.misses;
      }
    }

    return totalRequests > 0 ? totalHits / totalRequests : 0;
  }
}

// Integration with monitoring services
class CacheMetricsExporter {
  private monitor: CacheMonitor;

  constructor(monitor: CacheMonitor) {
    this.monitor = monitor;
    this.setupExports();
  }

  private setupExports(): void {
    // Export to Prometheus
    setInterval(() => {
      const metrics = this.monitor.getMetrics();
      // Send to Prometheus pushgateway
      this.exportToPrometheus(metrics);
    }, 60000); // Every minute

    // Export to DataDog
    setInterval(() => {
      const hitRate = this.monitor.getHitRate();
      // Send to DataDog
      this.exportToDataDog({ hitRate });
    }, 30000); // Every 30 seconds
  }

  private async exportToPrometheus(metrics: Record<string, CacheMetrics>): Promise<void> {
    // Implementation for Prometheus export
  }

  private async exportToDataDog(metrics: any): Promise<void> {
    // Implementation for DataDog export
  }
}`;

export default function AdvancedCachingPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [cacheMetrics, setCacheMetrics] = useState<CacheEntry[]>([
    {
      key: 'user:123',
      value: { name: 'John Doe', email: 'john@example.com' },
      timestamp: Date.now() - 120000,
      ttl: 300,
      hitCount: 45,
      layer: 'memory'
    },
    {
      key: 'products:featured',
      value: ['product1', 'product2', 'product3'],
      timestamp: Date.now() - 60000,
      ttl: 600,
      hitCount: 128,
      layer: 'redis'
    },
    {
      key: 'api:analytics',
      value: { views: 1000, clicks: 50 },
      timestamp: Date.now() - 30000,
      ttl: 3600,
      hitCount: 89,
      layer: 'cdn'
    }
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'multi-layer', label: 'Multi-Layer Cache' },
    { id: 'cdn-integration', label: 'CDN Integration' },
    { id: 'invalidation', label: 'Cache Invalidation' },
    { id: 'monitoring', label: 'Monitoring' },
    { id: 'demo', label: 'Live Demo' }
  ];

  const simulateCacheOperation = (operation: 'hit' | 'miss' | 'set') => {
    const newEntry: CacheEntry = {
      key: `simulated:${Date.now()}`,
      value: { data: 'simulated data' },
      timestamp: Date.now(),
      ttl: 300,
      hitCount: operation === 'hit' ? 1 : 0,
      layer: 'memory'
    };

    if (operation === 'set') {
      setCacheMetrics(prev => [...prev, newEntry]);
    } else if (operation === 'hit') {
      setCacheMetrics(prev => 
        prev.map(entry => 
          entry.key === 'user:123' 
            ? { ...entry, hitCount: entry.hitCount + 1 }
            : entry
        )
      );
    }
  };

  const getCacheLayerColor = (layer: string) => {
    switch (layer) {
      case 'memory': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'redis': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'cdn': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Advanced Caching Strategies
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Multi-layer caching with Redis, CDN integration, and intelligent invalidation patterns.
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
              Caching Architecture Overview
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">L1: Memory Cache</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Ultra-fast in-memory caching with LRU eviction</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔄</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">L2: Redis Cache</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Distributed caching with persistence and clustering</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🌐</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">L3: CDN Cache</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Global edge caching with intelligent purging</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Cache Performance Benefits
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Performance Gains</h4>
                <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• 10-1000x faster data retrieval</li>
                  <li>• Reduced database load</li>
                  <li>• Lower latency for global users</li>
                  <li>• Improved user experience</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Cost Optimization</h4>
                <ul className="space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• Reduced compute costs</li>
                  <li>• Lower bandwidth usage</li>
                  <li>• Decreased infrastructure scaling needs</li>
                  <li>• Optimized resource utilization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'multi-layer' && (
        <div className="space-y-6">
          <CodeBlock
            code={multiLayerCacheExample}
            language="typescript"
            title="Multi-Layer Cache Implementation"
          />
        </div>
      )}

      {selectedTab === 'cdn-integration' && (
        <div className="space-y-6">
          <CodeBlock
            code={cdnCacheExample}
            language="typescript"
            title="CDN Cache Integration"
          />
        </div>
      )}

      {selectedTab === 'invalidation' && (
        <div className="space-y-6">
          <CodeBlock
            code={cacheInvalidationExample}
            language="typescript"
            title="Advanced Cache Invalidation"
          />
        </div>
      )}

      {selectedTab === 'monitoring' && (
        <div className="space-y-6">
          <CodeBlock
            code={cacheMonitoringExample}
            language="typescript"
            title="Cache Performance Monitoring"
          />
        </div>
      )}

      {selectedTab === 'demo' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Cache Operations Demo
            </h3>
            
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => simulateCacheOperation('hit')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Simulate Cache Hit
              </button>
              <button
                onClick={() => simulateCacheOperation('miss')}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Simulate Cache Miss
              </button>
              <button
                onClick={() => simulateCacheOperation('set')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Cache Entry
              </button>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Current Cache Entries</h4>
              {cacheMetrics.map((entry, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                      {entry.key}
                    </code>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCacheLayerColor(entry.layer)}`}>
                      {entry.layer.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Hits:</span>
                      <span className="ml-1 font-medium">{entry.hitCount}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">TTL:</span>
                      <span className="ml-1 font-medium">{entry.ttl}s</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Age:</span>
                      <span className="ml-1 font-medium">{Math.floor((Date.now() - entry.timestamp) / 1000)}s</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Size:</span>
                      <span className="ml-1 font-medium">{JSON.stringify(entry.value).length}B</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}