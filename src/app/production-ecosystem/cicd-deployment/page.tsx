'use client';

import Link from 'next/link';
import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

export default function CICDDeploymentPage() {
  const [activeTab, setActiveTab] = useState('githubActions');

  const githubActionsExample = `# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

env:
  NODE_VERSION: '18'
  REGISTRY: ghcr.io
  IMAGE_NAME: {{ github.repository }}

jobs:
  test:
    name: Test
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: {{ env.NODE_VERSION }}
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run linting
        run: npm run lint
        
      - name: Run type checking
        run: npm run type-check
        
      - name: Run unit tests
        run: npm run test:coverage
        
      - name: Upload coverage reports
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
          
      - name: Run E2E tests
        run: |
          npm run build
          npm run test:e2e
          
  security:
    name: Security Scan
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        
      - name: Run security audit
        run: npm audit --audit-level=high
        
      - name: Run Snyk security scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: {{ secrets.SNYK_TOKEN }}
          
  build:
    name: Build and Deploy
    needs: [test, security]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: {{ env.NODE_VERSION }}
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build application
        run: npm run build
        env:
          NEXT_PUBLIC_API_URL: {{ secrets.NEXT_PUBLIC_API_URL }}
          DATABASE_URL: {{ secrets.DATABASE_URL }}
          
      - name: Build Docker image
        run: |
          docker build -t {{ env.REGISTRY }}/{{ env.IMAGE_NAME }}:{{ github.sha }} .
          docker tag {{ env.REGISTRY }}/{{ env.IMAGE_NAME }}:{{ github.sha }} {{ env.REGISTRY }}/{{ env.IMAGE_NAME }}:latest
          
      - name: Log in to Container Registry
        uses: docker/login-action@v3
        with:
          registry: {{ env.REGISTRY }}
          username: {{ github.actor }}
          password: {{ secrets.GITHUB_TOKEN }}
          
      - name: Push Docker image
        run: |
          docker push {{ env.REGISTRY }}/{{ env.IMAGE_NAME }}:{{ github.sha }}
          docker push {{ env.REGISTRY }}/{{ env.IMAGE_NAME }}:latest
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: {{ secrets.VERCEL_TOKEN }}
          vercel-org-id: {{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: {{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          
  notify:
    name: Notify
    needs: [build]
    runs-on: ubuntu-latest
    if: always()
    
    steps:
      - name: Notify Slack
        uses: 8398a7/action-slack@v3
        with:
          status: {{ job.status }}
          channel: '#deployments'
          webhook_url: {{ secrets.SLACK_WEBHOOK }}
        if: always()`;

  const dockerExample = `# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Environment variables must be present at build time
# https://github.com/vercel/next.js/discussions/14030
ARG NEXT_PUBLIC_API_URL
ARG DATABASE_URL
ARG NEXTAUTH_SECRET

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV DATABASE_URL=$DATABASE_URL
ENV NEXTAUTH_SECRET=$NEXTAUTH_SECRET

# Disable telemetry during the build
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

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
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/next-config-js/output
CMD ["node", "server.js"]

# .dockerignore
Dockerfile
.dockerignore
node_modules
npm-debug.log
README.md
.env
.env.local
.env.production.local
.env.staging.local
.git
.gitignore
.next
.vercel
coverage
.nyc_output
*.log
.DS_Store
.vscode
.idea`;

  const vercelConfigExample = `// vercel.json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1", "sfo1"],
  "env": {
    "DATABASE_URL": "@database-url",
    "NEXTAUTH_SECRET": "@nextauth-secret",
    "NEXTAUTH_URL": "@nextauth-url"
  },
  "build": {
    "env": {
      "NEXT_PUBLIC_API_URL": "https://api.yourdomain.com"
    }
  },
  "functions": {
    "app/api/*/route.js": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "origin-when-cross-origin"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/old-page",
      "destination": "/new-page",
      "permanent": true
    }
  ],
  "rewrites": [
    {
      "source": "/api/v1/:path*",
      "destination": "https://api.yourdomain.com/v1/:path*"
    }
  ]
}

// Environment Variables Setup
// .env.local
DATABASE_URL="postgresql://username:password@localhost:5432/mydb"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"

// .env.production
DATABASE_URL="postgresql://username:password@prod-db:5432/mydb"
NEXTAUTH_SECRET="your-production-secret-key"
NEXTAUTH_URL="https://yourdomain.com"
NEXT_PUBLIC_API_URL="https://yourdomain.com/api"`;

  const awsDeploymentExample = `# AWS CDK Deployment
# cdk/lib/nextjs-stack.ts
import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import { Construct } from 'constructs';

export class NextjsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // S3 bucket for static assets
    const assetsBucket = new s3.Bucket(this, 'AssetsBucket', {
      bucketName: \`nextjs-assets-\{this.account}\`,
      publicReadAccess: true,
      websiteIndexDocument: 'index.html',
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Lambda function for SSR
    const ssrFunction = new lambda.Function(this, 'SSRFunction', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('dist/lambda'),
      timeout: cdk.Duration.seconds(30),
      memorySize: 1024,
      environment: {
        NODE_ENV: 'production',
        DATABASE_URL: process.env.DATABASE_URL || '',
      },
    });

    // API Gateway for SSR
    const api = new apigateway.LambdaRestApi(this, 'NextjsApi', {
      handler: ssrFunction,
      proxy: true,
    });

    // CloudFront distribution
    const distribution = new cloudfront.Distribution(this, 'Distribution', {
      defaultBehavior: {
        origin: new origins.RestApiOrigin(api),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        cachePolicy: cloudfront.CachePolicy.CACHING_DISABLED,
      },
      additionalBehaviors: {
        '/_next/static/*': {
          origin: new origins.S3Origin(assetsBucket),
          viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        },
        '/static/*': {
          origin: new origins.S3Origin(assetsBucket),
          viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        },
      },
    });

    // Output the CloudFront URL
    new cdk.CfnOutput(this, 'DistributionDomainName', {
      value: distribution.distributionDomainName,
    });
  }
}

# Terraform Alternative
# terraform/main.tf
provider "aws" {
  region = var.aws_region
}

# S3 bucket for static assets
resource "aws_s3_bucket" "nextjs_assets" {
  bucket = "nextjs-assets-\{random_id.bucket_suffix.hex}"
}

resource "random_id" "bucket_suffix" {
  byte_length = 8
}

resource "aws_s3_bucket_public_access_block" "nextjs_assets" {
  bucket = aws_s3_bucket.nextjs_assets.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "nextjs_assets" {
  bucket = aws_s3_bucket.nextjs_assets.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "\{aws_s3_bucket.nextjs_assets.arn}/*"
      },
    ]
  })
}

# Lambda function for SSR
resource "aws_lambda_function" "nextjs_ssr" {
  filename         = "nextjs-ssr.zip"
  function_name    = "nextjs-ssr"
  role            = aws_iam_role.lambda_role.arn
  handler         = "index.handler"
  source_code_hash = filebase64sha256("nextjs-ssr.zip")
  runtime         = "nodejs18.x"
  timeout         = 30
  memory_size     = 1024

  environment {
    variables = {
      NODE_ENV = "production"
      DATABASE_URL = var.database_url
    }
  }
}

# IAM role for Lambda
resource "aws_iam_role" "lambda_role" {
  name = "nextjs-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      },
    ]
  })
}

resource "aws_iam_role_policy_attachment" "lambda_policy" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}`;

  const deploymentScriptsExample = `#!/bin/bash
# scripts/deploy.sh

set -e

# Configuration
ENVIRONMENT=$1
if [ -z "$ENVIRONMENT" ]; then
  echo "Usage: $0 <environment>"
  echo "Available environments: staging, production"
  exit 1
fi

echo "🚀 Deploying to $ENVIRONMENT..."

# Load environment-specific variables
if [ "$ENVIRONMENT" = "staging" ]; then
  export VERCEL_PROJECT_ID="$VERCEL_STAGING_PROJECT_ID"
  export DATABASE_URL="$STAGING_DATABASE_URL"
elif [ "$ENVIRONMENT" = "production" ]; then
  export VERCEL_PROJECT_ID="$VERCEL_PROD_PROJECT_ID"
  export DATABASE_URL="$PROD_DATABASE_URL"
else
  echo "❌ Invalid environment: $ENVIRONMENT"
  exit 1
fi

# Pre-deployment checks
echo "🔍 Running pre-deployment checks..."

# Check if all required environment variables are set
required_vars=("DATABASE_URL" "NEXTAUTH_SECRET" "VERCEL_PROJECT_ID")
for var in "{required_vars[@]}"; do
  if [ -z "{!var}" ]; then
    echo "❌ Required environment variable $var is not set"
    exit 1
  fi
done

# Run tests
echo "🧪 Running tests..."
npm run test:ci

# Run linting
echo "🔍 Running linting..."
npm run lint

# Run type checking
echo "📝 Running type checking..."
npm run type-check

# Build the application
echo "🔨 Building application..."
npm run build

# Database migrations (if needed)
if [ "$ENVIRONMENT" = "production" ]; then
  echo "🗄️ Running database migrations..."
  npx prisma migrate deploy
fi

# Deploy to Vercel
echo "📤 Deploying to Vercel..."
if [ "$ENVIRONMENT" = "production" ]; then
  vercel --prod --yes
else
  vercel --yes
fi

# Run post-deployment tests
echo "🧪 Running post-deployment tests..."
if [ "$ENVIRONMENT" = "production" ]; then
  npm run test:e2e:prod
else
  npm run test:e2e:staging
fi

# Send deployment notification
echo "📢 Sending deployment notification..."
if [ -n "$SLACK_WEBHOOK_URL" ]; then
  curl -X POST -H 'Content-type: application/json' \
    --data "{\"text\":\"✅ Deployment to $ENVIRONMENT completed successfully!\"}" \
    "$SLACK_WEBHOOK_URL"
fi

echo "✅ Deployment to $ENVIRONMENT completed successfully!"

# scripts/rollback.sh
#!/bin/bash

set -e

ENVIRONMENT=$1
VERSION=$2

if [ -z "$ENVIRONMENT" ] || [ -z "$VERSION" ]; then
  echo "Usage: $0 <environment> <version>"
  echo "Example: $0 production v1.2.3"
  exit 1
fi

echo "🔄 Rolling back $ENVIRONMENT to $VERSION..."

# Get the deployment ID for the specified version
DEPLOYMENT_ID=$(vercel ls --scope="$VERCEL_ORG_ID" | grep "$VERSION" | awk '{print $1}' | head -1)

if [ -z "$DEPLOYMENT_ID" ]; then
  echo "❌ No deployment found for version $VERSION"
  exit 1
fi

echo "📤 Promoting deployment $DEPLOYMENT_ID..."
vercel promote "$DEPLOYMENT_ID" --scope="$VERCEL_ORG_ID"

# Verify rollback
echo "🔍 Verifying rollback..."
sleep 30
npm run test:e2e:smoke

echo "✅ Rollback to $VERSION completed successfully!"

# Send rollback notification
if [ -n "$SLACK_WEBHOOK_URL" ]; then
  curl -X POST -H 'Content-type: application/json' \
    --data "{\"text\":\"🔄 Rollback to $VERSION completed successfully!\"}" \
    "$SLACK_WEBHOOK_URL"
fi`;

  const monitoringExample = `// scripts/deployment-monitor.ts
import { exec } from 'child_process';
import { promisify } from 'util';
import fetch from 'node-fetch';

const execAsync = promisify(exec);

interface HealthCheck {
  name: string;
  url: string;
  expectedStatus: number;
  timeout: number;
}

interface DeploymentConfig {
  environment: string;
  healthChecks: HealthCheck[];
  rollbackThreshold: number;
  monitoringDuration: number; // in minutes
}

class DeploymentMonitor {
  private config: DeploymentConfig;
  private failureCount = 0;
  private monitoringStartTime: number;

  constructor(config: DeploymentConfig) {
    this.config = config;
    this.monitoringStartTime = Date.now();
  }

  async startMonitoring(): Promise<void> {
    console.log(\`🔍 Starting deployment monitoring for \{this.config.environment}...\`);
    
    const monitoringInterval = setInterval(async () => {
      try {
        await this.runHealthChecks();
        
        // Check if monitoring duration has elapsed
        const elapsed = (Date.now() - this.monitoringStartTime) / (1000 * 60);
        if (elapsed >= this.config.monitoringDuration) {
          clearInterval(monitoringInterval);
          console.log('✅ Deployment monitoring completed successfully!');
          await this.sendNotification('✅ Deployment monitoring completed successfully!');
        }
      } catch (error) {
        console.error('❌ Health check failed:', error);
        this.failureCount++;
        
        if (this.failureCount >= this.config.rollbackThreshold) {
          clearInterval(monitoringInterval);
          await this.triggerRollback();
        }
      }
    }, 30000); // Check every 30 seconds
  }

  private async runHealthChecks(): Promise<void> {
    for (const check of this.config.healthChecks) {
      console.log(\`🔍 Checking \{check.name}...\`);
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), check.timeout);
      
      try {
        const response = await fetch(check.url, {
          signal: controller.signal,
          method: 'GET',
        });
        
        clearTimeout(timeoutId);
        
        if (response.status !== check.expectedStatus) {
          throw new Error(\`Expected status \{check.expectedStatus}, got \{response.status}\`);
        }
        
        console.log(\`✅ \{check.name} is healthy\`);
      } catch (error) {
        clearTimeout(timeoutId);
        throw new Error(\`\{check.name} failed: \{error}\`);
      }
    }
    
    // Reset failure count on successful health checks
    this.failureCount = 0;
  }

  private async triggerRollback(): Promise<void> {
    console.log('🚨 Triggering automatic rollback due to health check failures...');
    
    try {
      // Get the previous deployment
      const { stdout } = await execAsync('vercel ls --limit=5');
      const deployments = stdout.split('\n').filter(line => line.trim());
      
      if (deployments.length < 2) {
        throw new Error('No previous deployment found for rollback');
      }
      
      // Get the second deployment (previous one)
      const previousDeployment = deployments[1].split(' ')[0];
      
      // Promote the previous deployment
      await execAsync(\`vercel promote \{previousDeployment}\`);
      
      console.log('✅ Automatic rollback completed');
      await this.sendNotification('🚨 Automatic rollback triggered due to health check failures');
    } catch (error) {
      console.error('❌ Rollback failed:', error);
      await this.sendNotification('❌ Automatic rollback failed! Manual intervention required.');
    }
  }

  private async sendNotification(message: string): Promise<void> {
    const webhookUrl = process.env.SLACK_WEBHOOK_URL;
    if (!webhookUrl) return;
    
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: message,
          channel: '#deployments',
        }),
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  }
}

// Usage
const config: DeploymentConfig = {
  environment: process.env.ENVIRONMENT || 'production',
  healthChecks: [
    {
      name: 'Homepage',
      url: 'https://yourdomain.com',
      expectedStatus: 200,
      timeout: 10000,
    },
    {
      name: 'API Health',
      url: 'https://yourdomain.com/api/health',
      expectedStatus: 200,
      timeout: 5000,
    },
    {
      name: 'Database Health',
      url: 'https://yourdomain.com/api/health/db',
      expectedStatus: 200,
      timeout: 15000,
    },
  ],
  rollbackThreshold: 3,
  monitoringDuration: 10, // 10 minutes
};

const monitor = new DeploymentMonitor(config);
monitor.startMonitoring().catch(console.error);`;

  const tabs = [
    { id: 'githubActions', label: 'GitHub Actions', content: githubActionsExample },
    { id: 'docker', label: 'Docker Setup', content: dockerExample },
    { id: 'vercel', label: 'Vercel Config', content: vercelConfigExample },
    { id: 'aws', label: 'AWS Deployment', content: awsDeploymentExample },
    { id: 'scripts', label: 'Deployment Scripts', content: deploymentScriptsExample },
    { id: 'monitoring', label: 'Deployment Monitoring', content: monitoringExample },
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
          CI/CD & Deployment
        </h1>
        <p className="text-xl text-gray-600">
          Set up robust continuous integration and deployment pipelines for Next.js applications
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <LearningCard
          title="GitHub Actions"
          description="Automate testing, building, and deployment with GitHub Actions workflows"
          concepts={['CI/CD Pipelines', 'Automated Testing', 'Security Scanning', 'Deployment Automation']}
        />
        <LearningCard
          title="Docker Containerization"
          description="Package Next.js applications in Docker containers for consistent deployments"
          concepts={['Docker Images', 'Multi-stage Builds', 'Container Optimization', 'Security Best Practices']}
        />
        <LearningCard
          title="Vercel Deployment"
          description="Deploy Next.js applications to Vercel with optimal configuration"
          concepts={['Vercel CLI', 'Environment Variables', 'Preview Deployments', 'Edge Functions']}
        />
        <LearningCard
          title="AWS Deployment"
          description="Deploy to AWS using CDK, Terraform, or manual configuration"
          concepts={['AWS CDK', 'Lambda Functions', 'CloudFront', 'S3 Static Assets']}
        />
        <LearningCard
          title="Deployment Scripts"
          description="Create robust deployment and rollback scripts for production"
          concepts={['Bash Scripts', 'Pre-deployment Checks', 'Rollback Strategies', 'Notifications']}
        />
        <LearningCard
          title="Deployment Monitoring"
          description="Monitor deployments and implement automatic rollback mechanisms"
          concepts={['Health Checks', 'Automatic Rollback', 'Monitoring Scripts', 'Alerting']}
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
                className={`py-4 px-1 border-b-2 font-medium text-sm {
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
            language={activeTab === 'githubActions' ? 'yaml' : activeTab === 'docker' ? 'dockerfile' : 'typescript'}
          />
        </div>
      </div>

      {/* Deployment Best Practices */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Deployment Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">CI/CD Pipeline</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Run tests, linting, and security scans</li>
              <li>• Use environment-specific configurations</li>
              <li>• Implement proper secret management</li>
              <li>• Set up automated deployments</li>
              <li>• Include rollback mechanisms</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Container Strategy</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use multi-stage Docker builds</li>
              <li>• Optimize image size and layers</li>
              <li>• Implement security scanning</li>
              <li>• Use non-root users</li>
              <li>• Pin base image versions</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Environment Management</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Separate staging and production</li>
              <li>• Use environment variables for config</li>
              <li>• Implement feature flags</li>
              <li>• Monitor environment health</li>
              <li>• Plan for disaster recovery</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Monitoring & Alerting</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Set up deployment monitoring</li>
              <li>• Implement health checks</li>
              <li>• Configure alerting systems</li>
              <li>• Track deployment metrics</li>
              <li>• Plan incident response</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Common Pitfalls */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Common Deployment Pitfalls</h3>
        <div className="space-y-3 text-red-700">
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Missing environment variables:</strong> Forgetting to set required environment variables in production</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Database migration issues:</strong> Not running migrations or running them incorrectly</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Build cache problems:</strong> Not properly invalidating build caches</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Security vulnerabilities:</strong> Exposing secrets or using insecure configurations</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>No rollback plan:</strong> Deploying without a quick rollback strategy</span>
          </div>
        </div>
      </div>
    </div>
  );
}