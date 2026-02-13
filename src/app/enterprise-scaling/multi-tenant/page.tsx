import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function MultiTenantPage() {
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
            Multi-tenant Architecture
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Build architectures supporting multiple domains and tenant isolation with shared infrastructure.
          </p>
        </div>

        {/* Multi-tenancy Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🏢 Multi-tenancy Patterns
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Subdomain Routing</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                Each tenant gets their own subdomain.
              </p>
              <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                <li>• tenant1.app.com</li>
                <li>• tenant2.app.com</li>
                <li>• Easy DNS management</li>
                <li>• Clear tenant separation</li>
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Path-based Routing</h3>
              <p className="text-sm text-green-700 dark:text-green-300 mb-2">
                Tenants are identified by URL path.
              </p>
              <ul className="text-xs text-green-600 dark:text-green-400 space-y-1">
                <li>• app.com/tenant1</li>
                <li>• app.com/tenant2</li>
                <li>• Single domain</li>
                <li>• Simpler SSL management</li>
              </ul>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Custom Domains</h3>
              <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">
                Tenants can use their own domains.
              </p>
              <ul className="text-xs text-purple-600 dark:text-purple-400 space-y-1">
                <li>• tenant1.com</li>
                <li>• tenant2.org</li>
                <li>• White-label solution</li>
                <li>• Complex DNS setup</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Subdomain-based Multi-tenancy */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🌐 Subdomain-based Multi-tenancy
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Middleware for Tenant Detection</h3>
          <CodeBlock 
            language="typescript"
            code={`// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';
  
  // Extract subdomain
  const subdomain = hostname.split('.')[0];
  
  // Skip for localhost and main domain
  if (
    hostname === 'localhost:3000' ||
    hostname === 'app.com' ||
    subdomain === 'www'
  ) {
    return NextResponse.next();
  }
  
  // Validate tenant exists
  if (!isValidTenant(subdomain)) {
    return NextResponse.redirect(new URL('/tenant-not-found', request.url));
  }
  
  // Add tenant to headers for server components
  const response = NextResponse.next();
  response.headers.set('x-tenant-id', subdomain);
  
  // Rewrite URL to include tenant in path
  url.pathname = \`/tenant/\${subdomain}\${url.pathname}\`;
  
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

// Tenant validation (could be cached or from database)
function isValidTenant(subdomain: string): boolean {
  const validTenants = ['tenant1', 'tenant2', 'demo', 'test'];
  return validTenants.includes(subdomain);
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Tenant Context Provider</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/tenant-context.tsx
'use client';

import { createContext, useContext, ReactNode } from 'react';

interface Tenant {
  id: string;
  name: string;
  domain: string;
  settings: {
    theme: string;
    features: string[];
    branding: {
      logo: string;
      primaryColor: string;
      secondaryColor: string;
    };
  };
}

interface TenantContextType {
  tenant: Tenant | null;
  isLoading: boolean;
}

const TenantContext = createContext<TenantContextType>({
  tenant: null,
  isLoading: true,
});

export function TenantProvider({ 
  children, 
  initialTenant 
}: { 
  children: ReactNode;
  initialTenant: Tenant | null;
}) {
  return (
    <TenantContext.Provider value={{ 
      tenant: initialTenant, 
      isLoading: false 
    }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}

// Server-side tenant helper
export function getTenantFromHeaders(headers: Headers): string | null {
  return headers.get('x-tenant-id');
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Tenant-specific Layout</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/tenant/[tenantId]/layout.tsx
import { headers } from 'next/headers';
import { getTenantFromHeaders, TenantProvider } from '@/lib/tenant-context';
import { getTenantConfig } from '@/lib/tenant-service';

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tenantId: string };
}) {
  const headersList = headers();
  const tenantId = getTenantFromHeaders(headersList) || params.tenantId;
  
  // Fetch tenant configuration
  const tenant = await getTenantConfig(tenantId);
  
  if (!tenant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Tenant Not Found
          </h1>
          <p className="text-gray-600">
            The tenant "\{tenantId}" does not exist or is not active.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <TenantProvider initialTenant={tenant}>
      <div 
        className="min-h-screen"
        style={{
          '--primary-color': tenant.settings.branding.primaryColor,
          '--secondary-color': tenant.settings.branding.secondaryColor,
        } as React.CSSProperties}
      >
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <img 
                  src={tenant.settings.branding.logo} 
                  alt={tenant.name}
                  className="h-8 w-auto"
                />
                <h1 className="ml-3 text-xl font-semibold text-gray-900">
                  {tenant.name}
                </h1>
              </div>
            </div>
          </div>
        </header>
        
        <main>{children}</main>
      </div>
    </TenantProvider>
  );
}`}
          />
        </div>

        {/* Database Isolation Strategies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Database Isolation Strategies
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Shared Database + Row-Level Security</h3>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                <li>• Single database for all tenants</li>
                <li>• tenant_id column in every table</li>
                <li>• Database-level security policies</li>
                <li>• Most cost-effective</li>
                <li>• Potential security risks</li>
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Separate Databases</h3>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Each tenant has own database</li>
                <li>• Complete data isolation</li>
                <li>• Independent scaling</li>
                <li>• Higher operational complexity</li>
                <li>• More expensive</li>
              </ul>
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Shared Database Implementation</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/database.ts
import { PrismaClient } from '@prisma/client';
import { getTenantFromHeaders } from './tenant-context';

class TenantAwarePrisma extends PrismaClient {
  constructor() {
    super();
    
    // Add middleware to automatically filter by tenant
    this.$use(async (params, next) => {
      // Get current tenant from context
      const tenantId = getCurrentTenantId();
      
      if (!tenantId) {
        throw new Error('No tenant context found');
      }
      
      // Add tenant filter to all queries
      if (params.model && shouldFilterByTenant(params.model)) {
        if (params.action === 'findMany' || params.action === 'findFirst') {
          params.args = params.args || {};
          params.args.where = {
            ...params.args.where,
            tenantId,
          };
        }
        
        if (params.action === 'create' || params.action === 'createMany') {
          params.args = params.args || {};
          if (params.action === 'create') {
            params.args.data = {
              ...params.args.data,
              tenantId,
            };
          } else {
            // Handle createMany
            params.args.data = params.args.data.map((item: any) => ({
              ...item,
              tenantId,
            }));
          }
        }
        
        if (params.action === 'update' || params.action === 'updateMany' || params.action === 'delete' || params.action === 'deleteMany') {
          params.args = params.args || {};
          params.args.where = {
            ...params.args.where,
            tenantId,
          };
        }
      }
      
      return next(params);
    });
  }
}

function shouldFilterByTenant(model: string): boolean {
  // Models that should NOT be filtered by tenant
  const globalModels = ['User', 'Tenant', 'SystemConfig'];
  return !globalModels.includes(model);
}

function getCurrentTenantId(): string | null {
  // This would be set by middleware or context
  // In practice, you'd use AsyncLocalStorage or similar
  return process.env.CURRENT_TENANT_ID || null;
}

export const db = new TenantAwarePrisma();`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Separate Database Implementation</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/tenant-database.ts
import { PrismaClient } from '@prisma/client';

class TenantDatabaseManager {
  private static instance: TenantDatabaseManager;
  private connections: Map<string, PrismaClient> = new Map();
  
  static getInstance(): TenantDatabaseManager {
    if (!TenantDatabaseManager.instance) {
      TenantDatabaseManager.instance = new TenantDatabaseManager();
    }
    return TenantDatabaseManager.instance;
  }
  
  async getConnection(tenantId: string): Promise<PrismaClient> {
    if (!this.connections.has(tenantId)) {
      const databaseUrl = await this.getTenantDatabaseUrl(tenantId);
      const prisma = new PrismaClient({
        datasources: {
          db: {
            url: databaseUrl,
          },
        },
      });
      
      this.connections.set(tenantId, prisma);
    }
    
    return this.connections.get(tenantId)!;
  }
  
  private async getTenantDatabaseUrl(tenantId: string): Promise<string> {
    // Get tenant-specific database URL
    // This could come from environment variables, a config service, etc.
    const baseUrl = process.env.DATABASE_URL_TEMPLATE;
    return baseUrl.replace('{tenant}', tenantId);
  }
  
  async closeConnection(tenantId: string): Promise<void> {
    const connection = this.connections.get(tenantId);
    if (connection) {
      await connection.$disconnect();
      this.connections.delete(tenantId);
    }
  }
  
  async closeAllConnections(): Promise<void> {
    await Promise.all(
      Array.from(this.connections.values()).map(conn => conn.$disconnect())
    );
    this.connections.clear();
  }
}

export async function getTenantDatabase(tenantId: string): Promise<PrismaClient> {
  const manager = TenantDatabaseManager.getInstance();
  return manager.getConnection(tenantId);
}`}
          />
        </div>

        {/* Tenant Configuration Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Tenant Configuration Management
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Tenant Service</h3>
          <CodeBlock 
            language="typescript"
            code={`// lib/tenant-service.ts
import { cache } from 'react';
import { Redis } from 'ioredis';

interface TenantConfig {
  id: string;
  name: string;
  domain: string;
  status: 'active' | 'inactive' | 'suspended';
  plan: 'basic' | 'pro' | 'enterprise';
  settings: {
    theme: {
      primaryColor: string;
      secondaryColor: string;
      logo: string;
      favicon: string;
    };
    features: {
      analytics: boolean;
      customDomain: boolean;
      sso: boolean;
      apiAccess: boolean;
    };
    limits: {
      users: number;
      storage: number; // in MB
      apiCalls: number; // per month
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

class TenantService {
  private redis: Redis;
  
  constructor() {
    this.redis = new Redis(process.env.REDIS_URL!);
  }
  
  // Cache tenant config for 5 minutes
  getTenantConfig = cache(async (tenantId: string): Promise<TenantConfig | null> => {
    try {
      // Try cache first
      const cached = await this.redis.get(\`tenant:\${tenantId}\`);
      if (cached) {
        return JSON.parse(cached);
      }
      
      // Fetch from database
      const tenant = await this.fetchTenantFromDatabase(tenantId);
      if (tenant) {
        // Cache for 5 minutes
        await this.redis.setex(\`tenant:\${tenantId}\`, 300, JSON.stringify(tenant));
      }
      
      return tenant;
    } catch (error) {
      console.error('Error fetching tenant config:', error);
      return null;
    }
  });
  
  private async fetchTenantFromDatabase(tenantId: string): Promise<TenantConfig | null> {
    // Your database query logic here
    // This is a mock implementation
    const mockTenants: Record<string, TenantConfig> = {
      'tenant1': {
        id: 'tenant1',
        name: 'Acme Corp',
        domain: 'tenant1.app.com',
        status: 'active',
        plan: 'pro',
        settings: {
          theme: {
            primaryColor: '#3b82f6',
            secondaryColor: '#1e40af',
            logo: '/logos/tenant1.png',
            favicon: '/favicons/tenant1.ico',
          },
          features: {
            analytics: true,
            customDomain: true,
            sso: true,
            apiAccess: true,
          },
          limits: {
            users: 100,
            storage: 10000,
            apiCalls: 100000,
          },
        },
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15'),
      },
    };
    
    return mockTenants[tenantId] || null;
  }
  
  async updateTenantConfig(tenantId: string, updates: Partial<TenantConfig>): Promise<void> {
    // Update in database
    await this.updateTenantInDatabase(tenantId, updates);
    
    // Invalidate cache
    await this.redis.del(\`tenant:\${tenantId}\`);
  }
  
  private async updateTenantInDatabase(tenantId: string, updates: Partial<TenantConfig>): Promise<void> {
    // Your database update logic here
    console.log(\`Updating tenant \${tenantId}\`, updates);
  }
  
  async validateTenantAccess(tenantId: string, feature: string): Promise<boolean> {
    const config = await this.getTenantConfig(tenantId);
    if (!config || config.status !== 'active') {
      return false;
    }
    
    // Check feature access based on plan
    const featureAccess: Record<string, string[]> = {
      basic: ['analytics'],
      pro: ['analytics', 'customDomain', 'sso'],
      enterprise: ['analytics', 'customDomain', 'sso', 'apiAccess'],
    };
    
    return featureAccess[config.plan]?.includes(feature) || false;
  }
}

export const tenantService = new TenantService();
export { type TenantConfig };`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Feature Gates</h3>
          <CodeBlock 
            language="tsx"
            code={`// components/FeatureGate.tsx
import { useTenant } from '@/lib/tenant-context';
import { tenantService } from '@/lib/tenant-service';
import { useEffect, useState } from 'react';

interface FeatureGateProps {
  feature: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function FeatureGate({ feature, children, fallback }: FeatureGateProps) {
  const { tenant } = useTenant();
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (tenant) {
      tenantService.validateTenantAccess(tenant.id, feature)
        .then(setHasAccess)
        .finally(() => setLoading(false));
    }
  }, [tenant, feature]);
  
  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-4 rounded"></div>;
  }
  
  if (!hasAccess) {
    return fallback || (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">
          This feature is not available in your current plan.
        </p>
      </div>
    );
  }
  
  return <>{children}</>;
}

// Usage example
export function AnalyticsDashboard() {
  return (
    <FeatureGate 
      feature="analytics"
      fallback={
        <div className="text-center p-8">
          <h3 className="text-lg font-semibold mb-2">Analytics Not Available</h3>
          <p className="text-gray-600 mb-4">
            Upgrade to Pro to access analytics features.
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Upgrade Now
          </button>
        </div>
      }
    >
      <div>
        {/* Analytics dashboard content */}
        <h2>Analytics Dashboard</h2>
        {/* Charts, metrics, etc. */}
      </div>
    </FeatureGate>
  );
}`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Multi-tenant Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Implement proper tenant isolation at all layers</li>
                <li>• Cache tenant configurations for performance</li>
                <li>• Use middleware for tenant detection and routing</li>
                <li>• Implement feature gates based on tenant plans</li>
                <li>• Monitor per-tenant resource usage</li>
                <li>• Plan for tenant data migration and backup</li>
                <li>• Implement tenant-aware logging and monitoring</li>
                <li>• Use database connection pooling efficiently</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Mix tenant data without proper isolation</li>
                <li>• Hard-code tenant-specific logic in components</li>
                <li>• Forget to validate tenant access for all operations</li>
                <li>• Ignore performance implications of tenant filtering</li>
                <li>• Skip tenant-specific error handling</li>
                <li>• Use global caches for tenant-specific data</li>
                <li>• Forget to handle tenant deactivation/deletion</li>
                <li>• Expose tenant data through shared resources</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚡ Architecture Considerations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Security</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Row-level security</li>
                  <li>• API authentication</li>
                  <li>• Data encryption</li>
                  <li>• Audit logging</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Performance</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Connection pooling</li>
                  <li>• Query optimization</li>
                  <li>• Caching strategies</li>
                  <li>• Resource limits</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Scalability</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Horizontal sharding</li>
                  <li>• Load balancing</li>
                  <li>• Auto-scaling</li>
                  <li>• CDN distribution</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}