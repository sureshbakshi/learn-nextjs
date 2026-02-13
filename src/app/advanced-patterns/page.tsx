'use client';

import { useState } from 'react';
import Link from 'next/link';
import CodeBlock from '@/components/ui/CodeBlock';

interface AdvancedPattern {
  id: string;
  title: string;
  description: string;
  difficulty: 'Expert' | 'Advanced' | 'Senior';
  concepts: string[];
  href: string;
  codeExample?: string;
}

const advancedPatterns: AdvancedPattern[] = [
  {
    id: 'micro-frontends',
    title: 'Micro-Frontends Architecture',
    description: 'Module federation, dynamic imports, and micro-frontend orchestration patterns for large-scale applications.',
    difficulty: 'Expert',
    concepts: ['Module Federation', 'Dynamic Imports', 'Runtime Integration', 'Shared Dependencies'],
    href: '/advanced-patterns/micro-frontends',
    codeExample: `// next.config.js
const ModuleFederationPlugin = require('@module-federation/nextjs-mf');

module.exports = {
  webpack: (config, options) => {
    config.plugins.push(
      new ModuleFederationPlugin({
        name: 'shell',
        remotes: {
          mfe1: 'mfe1@http://localhost:3001/_next/static/chunks/remoteEntry.js',
          mfe2: 'mfe2@http://localhost:3002/_next/static/chunks/remoteEntry.js',
        },
      })
    );
    return config;
  },
};`
  },
  {
    id: 'advanced-caching',
    title: 'Advanced Caching Strategies',
    description: 'Multi-layer caching with Redis, CDN integration, cache invalidation patterns, and distributed caching.',
    difficulty: 'Expert',
    concepts: ['Redis Integration', 'CDN Caching', 'Cache Invalidation', 'Distributed Cache'],
    href: '/advanced-patterns/advanced-caching',
    codeExample: `// Advanced cache strategy with Redis
import { Redis } from 'ioredis';
import { NextRequest, NextResponse } from 'next/server';

const redis = new Redis(process.env.REDIS_URL);

export async function GET(request: NextRequest) {
  const cacheKey = \`api:data:\${request.nextUrl.searchParams.toString()}\`;
  
  // L1: Memory cache
  const memoryCache = globalThis.cache?.get(cacheKey);
  if (memoryCache) return NextResponse.json(memoryCache);
  
  // L2: Redis cache
  const redisCache = await redis.get(cacheKey);
  if (redisCache) {
    const data = JSON.parse(redisCache);
    globalThis.cache?.set(cacheKey, data);
    return NextResponse.json(data);
  }
  
  // L3: Database/API
  const data = await fetchFromDatabase();
  await redis.setex(cacheKey, 300, JSON.stringify(data));
  globalThis.cache?.set(cacheKey, data);
  
  return NextResponse.json(data);
}`
  },
  {
    id: 'observability',
    title: 'Production Observability',
    description: 'OpenTelemetry, distributed tracing, metrics collection, and performance monitoring for production apps.',
    difficulty: 'Expert',
    concepts: ['OpenTelemetry', 'Distributed Tracing', 'Metrics', 'APM Integration'],
    href: '/advanced-patterns/observability'
  },
  {
    id: 'security-hardening',
    title: 'Security Hardening',
    description: 'CSP policies, CSRF protection, rate limiting, input validation, and security headers for production.',
    difficulty: 'Expert',
    concepts: ['CSP', 'CSRF Protection', 'Rate Limiting', 'Security Headers'],
    href: '/advanced-patterns/security-hardening'
  },
  {
    id: 'performance-optimization',
    title: 'Advanced Performance Optimization',
    description: 'Bundle analysis, code splitting strategies, preloading, prefetching, and Core Web Vitals optimization.',
    difficulty: 'Senior',
    concepts: ['Bundle Analysis', 'Code Splitting', 'Preloading', 'Core Web Vitals'],
    href: '/advanced-patterns/performance-optimization'
  },
  {
    id: 'testing-strategies',
    title: 'Advanced Testing Strategies',
    description: 'E2E testing, visual regression, performance testing, and testing in production patterns.',
    difficulty: 'Senior',
    concepts: ['E2E Testing', 'Visual Regression', 'Performance Testing', 'Testing in Production'],
    href: '/advanced-patterns/testing-strategies'
  },
  {
    id: 'deployment-patterns',
    title: 'Advanced Deployment Patterns',
    description: 'Blue-green deployments, canary releases, feature flags, and progressive rollouts.',
    difficulty: 'Senior',
    concepts: ['Blue-Green', 'Canary Releases', 'Feature Flags', 'Progressive Rollouts'],
    href: '/advanced-patterns/deployment-patterns'
  },
  {
    id: 'data-patterns',
    title: 'Advanced Data Patterns',
    description: 'GraphQL federation, real-time subscriptions, optimistic updates, and offline-first patterns.',
    difficulty: 'Advanced',
    concepts: ['GraphQL Federation', 'Real-time Subscriptions', 'Optimistic Updates', 'Offline-First'],
    href: '/advanced-patterns/data-patterns'
  }
];

export default function AdvancedPatternsPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [expandedPattern, setExpandedPattern] = useState<string | null>(null);

  const filteredPatterns = selectedDifficulty === 'All' 
    ? advancedPatterns 
    : advancedPatterns.filter(pattern => pattern.difficulty === selectedDifficulty);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Expert': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Advanced': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'Senior': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Advanced Next.js Patterns
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          Enterprise-grade patterns and practices for senior software engineers with 8+ years of experience.
        </p>
        
        {/* Difficulty Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['All', 'Expert', 'Advanced', 'Senior'].map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setSelectedDifficulty(difficulty)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedDifficulty === difficulty
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6">
        {filteredPatterns.map((pattern) => (
          <div
            key={pattern.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {pattern.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(pattern.difficulty)}`}>
                      {pattern.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {pattern.description}
                  </p>
                  
                  {/* Concepts */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Key Concepts:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {pattern.concepts.map((concept, index) => (
                        <span
                          key={index}
                          className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 rounded"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Code Example */}
              {pattern.codeExample && (
                <div className="mb-4">
                  <button
                    onClick={() => setExpandedPattern(
                      expandedPattern === pattern.id ? null : pattern.id
                    )}
                    className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-2"
                  >
                    {expandedPattern === pattern.id ? 'Hide' : 'Show'} Code Example
                  </button>
                  {expandedPattern === pattern.id && (
                    <CodeBlock
                      code={pattern.codeExample}
                      language="javascript"
                      title="Implementation Example"
                    />
                  )}
                </div>
              )}
              
              {/* Action Button */}
              <div className="flex justify-between items-center">
                <Link
                  href={pattern.href}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Explore Pattern
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {pattern.concepts.length} concepts covered
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredPatterns.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No patterns found for the selected difficulty level.
          </p>
        </div>
      )}
    </div>
  );
}