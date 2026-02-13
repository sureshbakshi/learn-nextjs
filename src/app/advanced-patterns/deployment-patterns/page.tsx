'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

// Example: Vercel Deployment Configuration
const vercelConfig = `// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ],
  "env": {
    "CUSTOM_KEY": "@custom-key"
  },
  "functions": {
    "app/api/edge/route.js": {
      "runtime": "edge"
    }
  }
}`;

// Example: Docker Multi-stage Build
const dockerConfig = `# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \\
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \\
  elif [ -f package-lock.json ]; then npm ci; \\
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \\
  else echo "Lockfile not found." && exit 1; \\
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Environment variables must be present at build time
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Disable telemetry during the build
ENV NEXT_TELEMETRY_DISABLED 1

RUN yarn build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]`;

// Example: AWS Lambda Deployment
const awsLambdaConfig = `// serverless.yml
service: nextjs-app

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  stage: \${opt:stage, 'dev'}
  environment:
    NODE_ENV: production
    NEXT_PUBLIC_API_URL: \${env:NEXT_PUBLIC_API_URL}

functions:
  nextjs:
    handler: lambda.handler
    events:
      - http:
          path: /{proxy+}
          method: ANY
      - http:
          path: /
          method: ANY

plugins:
  - serverless-nextjs-plugin

custom:
  nextjs:
    nextConfigDir: './'
    assetsBucketName: 'my-nextjs-assets-\${self:provider.stage}'

# lambda.js
const { createLambdaProxyHandler } = require('@sls-next/lambda-at-edge');

const handler = createLambdaProxyHandler({
  logLambdaExecutionTimes: true,
});

module.exports = { handler };`;

// Example: GitHub Actions CI/CD
const githubActionsConfig = `# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Use Node.js \${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test
      
      - name: Run linting
        run: npm run lint
      
      - name: Type check
        run: npm run type-check
      
      - name: Build application
        run: npm run build
        env:
          NEXT_PUBLIC_API_URL: \${{ secrets.NEXT_PUBLIC_API_URL }}

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.ORG_ID }}
          vercel-project-id: \${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
          working-directory: ./`;

// Example: Environment Configuration
const envConfig = `// Environment Variables Management

// .env.local (development)
NEXT_PUBLIC_API_URL=http://localhost:3001
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

// .env.production (production)
NEXT_PUBLIC_API_URL=https://api.yourapp.com
DATABASE_URL=\${DATABASE_URL}
NEXTAUTH_SECRET=\${NEXTAUTH_SECRET}
NEXTAUTH_URL=https://yourapp.com

// next.config.js - Environment validation
const nextConfig = {
  env: {
    customKey: 'my-value',
  },
  publicRuntimeConfig: {
    // Will be available on both server and client
    staticFolder: '/static',
  },
  serverRuntimeConfig: {
    // Will only be available on the server side
    mySecret: 'secret',
    secondSecret: process.env.SECOND_SECRET,
  },
};

// Environment validation utility
const requiredEnvVars = [
  'DATABASE_URL',
  'NEXTAUTH_SECRET',
  'NEXTAUTH_URL'
];

requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(\`Missing required environment variable: \${envVar}\`);
  }
});`;

// Example: Edge Runtime Deployment
const edgeRuntimeConfig = `// Edge Runtime Configuration

// next.config.js
const nextConfig = {
  experimental: {
    runtime: 'experimental-edge',
  },
};

// API Route with Edge Runtime
// app/api/edge/route.js
export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const country = request.geo?.country || 'Unknown';
  
  return new Response(
    JSON.stringify({
      message: 'Hello from Edge Runtime',
      country,
      timestamp: new Date().toISOString(),
    }),
    {
      headers: {
        'content-type': 'application/json',
        'cache-control': 'public, max-age=60',
      },
    }
  );
}

// Middleware with Edge Runtime
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Geolocation-based routing
  const country = request.geo?.country || 'US';
  const url = request.nextUrl.clone();
  
  if (country === 'GB' && !url.pathname.startsWith('/uk')) {
    url.pathname = \`/uk\${url.pathname}\`;
    return NextResponse.redirect(url);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};`;

// Example: Performance Monitoring
const performanceMonitoring = `// Performance Monitoring Setup

// next.config.js
const nextConfig = {
  // Enable experimental features
  experimental: {
    instrumentationHook: true,
  },
  // Web Vitals reporting
  onDemandEntries: {
    // Period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // Number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
};

// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Server-side monitoring
    const { NodeSDK } = await import('@opentelemetry/sdk-node');
    const { getNodeAutoInstrumentations } = await import('@opentelemetry/auto-instrumentations-node');
    
    const sdk = new NodeSDK({
      instrumentations: [getNodeAutoInstrumentations()],
    });
    
    sdk.start();
  }
}

// app/layout.tsx - Web Vitals
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

// Custom Web Vitals reporting
export function reportWebVitals(metric) {
  console.log(metric);
  
  // Send to analytics service
  if (typeof window !== 'undefined') {
    window.gtag?.('event', metric.name, {
      value: Math.round(metric.value),
      event_label: metric.id,
      non_interaction: true,
    });
  }
}`;

export default function DeploymentPatternsPage() {
  const patterns = [
    {
      title: "Vercel Deployment",
      description: "Official Next.js hosting platform with zero-config deployments",
      href: "#vercel",
      concepts: ["Zero-config", "Edge Functions", "Serverless", "Preview Deployments"]
    },
    {
      title: "Docker Containerization",
      description: "Multi-stage Docker builds for production deployments",
      href: "#docker",
      concepts: ["Multi-stage builds", "Image optimization", "Security", "Standalone output"]
    },
    {
      title: "AWS Lambda",
      description: "Serverless deployment with AWS Lambda and CloudFront",
      href: "#aws-lambda",
      concepts: ["Serverless", "Lambda@Edge", "CloudFront", "S3"]
    },
    {
      title: "CI/CD Pipelines",
      description: "Automated testing and deployment workflows",
      href: "#cicd",
      concepts: ["GitHub Actions", "Testing", "Linting", "Build optimization"]
    },
    {
      title: "Environment Management",
      description: "Configuration and secrets management across environments",
      href: "#environment",
      concepts: ["Environment variables", "Secrets", "Configuration validation"]
    },
    {
      title: "Edge Runtime",
      description: "Deploy functions closer to users with Edge Runtime",
      href: "#edge-runtime",
      concepts: ["Edge Functions", "Geolocation", "Low latency", "Global distribution"]
    },
    {
      title: "Performance Monitoring",
      description: "Monitor and optimize application performance in production",
      href: "#monitoring",
      concepts: ["Web Vitals", "OpenTelemetry", "Analytics", "Performance tracking"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Next.js Deployment Patterns
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn advanced deployment strategies, CI/CD pipelines, containerization, 
            and production optimization techniques for Next.js applications.
          </p>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <Link 
            href="/advanced-patterns" 
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Advanced Patterns
          </Link>
        </div>

        {/* Pattern Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {patterns.map((pattern, index) => (
            <LearningCard
              key={index}
              title={pattern.title}
              description={pattern.description}
              href={pattern.href}
              concepts={pattern.concepts}
            />
          ))}
        </div>

        {/* Detailed Examples */}
        <div className="space-y-12">
          {/* Vercel Deployment */}
          <section id="vercel" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Vercel Deployment</h2>
            <p className="text-gray-600 mb-6">
              Vercel provides the best developer experience for Next.js applications with 
              zero-configuration deployments, automatic HTTPS, and global CDN.
            </p>
            <CodeBlock code={vercelConfig} language="json" />
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Key Features:</h3>
              <ul className="text-blue-800 space-y-1">
                <li>• Automatic deployments from Git</li>
                <li>• Preview deployments for every push</li>
                <li>• Edge Functions with zero cold starts</li>
                <li>• Built-in analytics and monitoring</li>
                <li>• Automatic image optimization</li>
              </ul>
            </div>
          </section>

          {/* Docker Deployment */}
          <section id="docker" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Docker Containerization</h2>
            <p className="text-gray-600 mb-6">
              Use multi-stage Docker builds to create optimized, secure containers 
              for production deployments across any infrastructure.
            </p>
            <CodeBlock code={dockerConfig} language="dockerfile" />
            
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">Best Practices:</h3>
              <ul className="text-green-800 space-y-1">
                <li>• Use multi-stage builds to reduce image size</li>
                <li>• Run as non-root user for security</li>
                <li>• Leverage standalone output for minimal runtime</li>
                <li>• Cache dependencies for faster builds</li>
                <li>• Set proper environment variables</li>
              </ul>
            </div>
          </section>

          {/* AWS Lambda */}
          <section id="aws-lambda" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">AWS Lambda Deployment</h2>
            <p className="text-gray-600 mb-6">
              Deploy Next.js applications as serverless functions using AWS Lambda 
              with CloudFront for global distribution and S3 for static assets.
            </p>
            <CodeBlock code={awsLambdaConfig} language="yaml" />
            
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">Considerations:</h3>
              <ul className="text-yellow-800 space-y-1">
                <li>• Cold start latency for infrequently used functions</li>
                <li>• 15-minute maximum execution time</li>
                <li>• Package size limitations (250MB unzipped)</li>
                <li>• Static assets served from S3/CloudFront</li>
                <li>• Environment variable management</li>
              </ul>
            </div>
          </section>

          {/* CI/CD Pipeline */}
          <section id="cicd" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">CI/CD Pipelines</h2>
            <p className="text-gray-600 mb-6">
              Implement automated testing, linting, and deployment workflows 
              to ensure code quality and reliable deployments.
            </p>
            <CodeBlock code={githubActionsConfig} language="yaml" />
            
            <div className="mt-6 p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">Pipeline Stages:</h3>
              <ul className="text-purple-800 space-y-1">
                <li>• Code quality checks (ESLint, Prettier)</li>
                <li>• Type checking with TypeScript</li>
                <li>• Unit and integration testing</li>
                <li>• Build verification</li>
                <li>• Security scanning</li>
                <li>• Automated deployment</li>
              </ul>
            </div>
          </section>

          {/* Environment Management */}
          <section id="environment" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Environment Management</h2>
            <p className="text-gray-600 mb-6">
              Properly manage configuration, secrets, and environment-specific 
              settings across development, staging, and production environments.
            </p>
            <CodeBlock code={envConfig} language="javascript" />
            
            <div className="mt-6 p-4 bg-red-50 rounded-lg">
              <h3 className="font-semibold text-red-900 mb-2">Security Guidelines:</h3>
              <ul className="text-red-800 space-y-1">
                <li>• Never commit secrets to version control</li>
                <li>• Use NEXT_PUBLIC_ prefix only for client-safe variables</li>
                <li>• Validate required environment variables at startup</li>
                <li>• Use different secrets for each environment</li>
                <li>• Implement secret rotation policies</li>
              </ul>
            </div>
          </section>

          {/* Edge Runtime */}
          <section id="edge-runtime" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Edge Runtime Deployment</h2>
            <p className="text-gray-600 mb-6">
              Deploy functions closer to users using Edge Runtime for reduced latency 
              and improved performance with geolocation-based features.
            </p>
            <CodeBlock code={edgeRuntimeConfig} language="javascript" />
            
            <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
              <h3 className="font-semibold text-indigo-900 mb-2">Edge Runtime Benefits:</h3>
              <ul className="text-indigo-800 space-y-1">
                <li>• Sub-100ms cold starts</li>
                <li>• Global distribution</li>
                <li>• Built-in geolocation data</li>
                <li>• Automatic scaling</li>
                <li>• Reduced bandwidth costs</li>
              </ul>
            </div>
          </section>

          {/* Performance Monitoring */}
          <section id="monitoring" className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Performance Monitoring</h2>
            <p className="text-gray-600 mb-6">
              Implement comprehensive monitoring and observability to track 
              application performance, user experience, and system health.
            </p>
            <CodeBlock code={performanceMonitoring} language="javascript" />
            
            <div className="mt-6 p-4 bg-teal-50 rounded-lg">
              <h3 className="font-semibold text-teal-900 mb-2">Monitoring Metrics:</h3>
              <ul className="text-teal-800 space-y-1">
                <li>• Core Web Vitals (LCP, FID, CLS)</li>
                <li>• Server response times</li>
                <li>• Error rates and exceptions</li>
                <li>• Resource utilization</li>
                <li>• User journey analytics</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Common Pitfalls */}
        <div className="mt-12 bg-red-50 border border-red-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-red-900 mb-4">Deployment Pitfalls</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-red-800 mb-2">Environment Issues:</h3>
              <ul className="text-red-700 space-y-1">
                <li>• Missing environment variables in production</li>
                <li>• Exposing secrets through NEXT_PUBLIC_ prefix</li>
                <li>• Different behavior between dev and production</li>
                <li>• Hardcoded URLs and configurations</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-red-800 mb-2">Performance Issues:</h3>
              <ul className="text-red-700 space-y-1">
                <li>• Large bundle sizes in production</li>
                <li>• Unoptimized images and assets</li>
                <li>• Missing caching strategies</li>
                <li>• Blocking server-side operations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}