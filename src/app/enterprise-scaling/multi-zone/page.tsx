import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function MultiZonePage() {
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
            Multi-zone Deployment
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Split large apps into smaller, independent Next.js projects that behave as one unified application.
          </p>
        </div>

        {/* Multi-zone Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🌐 Multi-zone Architecture Overview
          </h2>
          
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Multi-zone deployment allows you to split a large Next.js application into multiple smaller applications, 
              each responsible for different routes or features, while maintaining a seamless user experience.
            </p>
            
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Example Architecture:</h3>
              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <div>• <strong>Zone A (Marketing):</strong> www.example.com/ - Landing pages, blog, pricing</div>
                <div>• <strong>Zone B (Application):</strong> www.example.com/app - Main application features</div>
                <div>• <strong>Zone C (Admin):</strong> www.example.com/admin - Admin dashboard</div>
                <div>• <strong>Zone D (API):</strong> api.example.com - Dedicated API services</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Benefits</h3>
              <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                <li>• Independent deployments</li>
                <li>• Team autonomy</li>
                <li>• Technology diversity</li>
                <li>• Reduced build times</li>
                <li>• Better fault isolation</li>
                <li>• Easier maintenance</li>
              </ul>
            </div>
            
            <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">Challenges</h3>
              <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1">
                <li>• Routing complexity</li>
                <li>• Shared state management</li>
                <li>• Cross-zone navigation</li>
                <li>• Asset optimization</li>
                <li>• SEO considerations</li>
                <li>• Development setup</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Zone Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Zone Configuration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Zone A: Marketing Site (Root Zone)</h3>
          <CodeBlock 
            language="javascript"
            code={`// marketing-site/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // This is the root zone that handles the main domain
  async rewrites() {
    return {
      beforeFiles: [
        // Proxy app routes to Zone B
        {
          source: '/app/:path*',
          destination: 'https://app-zone.internal.com/app/:path*',
        },
        // Proxy admin routes to Zone C
        {
          source: '/admin/:path*',
          destination: 'https://admin-zone.internal.com/admin/:path*',
        },
        // Proxy API routes to Zone D
        {
          source: '/api/:path*',
          destination: 'https://api-zone.internal.com/api/:path*',
        },
      ],
    };
  },
  
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Zone',
            value: 'marketing',
          },
        ],
      },
    ];
  },
  
  // Optimize for marketing content
  images: {
    domains: ['cdn.example.com'],
    formats: ['image/webp', 'image/avif'],
  },
  
  // Enable static optimization
  output: 'standalone',
};

module.exports = nextConfig;`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Zone B: Application Zone</h3>
          <CodeBlock 
            language="javascript"
            code={`// app-zone/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set base path for this zone
  basePath: '/app',
  
  async rewrites() {
    return {
      beforeFiles: [
        // Handle navigation back to marketing
        {
          source: '/',
          destination: 'https://www.example.com/',
        },
        {
          source: '/pricing',
          destination: 'https://www.example.com/pricing',
        },
        {
          source: '/blog/:path*',
          destination: 'https://www.example.com/blog/:path*',
        },
        // Proxy admin routes
        {
          source: '/admin/:path*',
          destination: 'https://admin-zone.internal.com/admin/:path*',
        },
      ],
    };
  },
  
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Zone',
            value: 'application',
          },
          // CORS headers for cross-zone requests
          {
            key: 'Access-Control-Allow-Origin',
            value: 'https://www.example.com',
          },
        ],
      },
    ];
  },
  
  // Application-specific optimizations
  experimental: {
    appDir: true,
    serverComponentsExternalPackages: ['@prisma/client'],
  },
  
  output: 'standalone',
};

module.exports = nextConfig;`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Zone C: Admin Zone</h3>
          <CodeBlock 
            language="javascript"
            code={`// admin-zone/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/admin',
  
  async rewrites() {
    return {
      beforeFiles: [
        // Handle navigation to other zones
        {
          source: '/',
          destination: 'https://www.example.com/',
        },
        {
          source: '/app/:path*',
          destination: 'https://app-zone.internal.com/app/:path*',
        },
      ],
    };
  },
  
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Zone',
            value: 'admin',
          },
          // Security headers for admin zone
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
  
  // Admin-specific security and performance
  experimental: {
    appDir: true,
  },
  
  // Disable some optimizations for admin interface
  images: {
    unoptimized: true, // Admin might need original images
  },
  
  output: 'standalone',
};

module.exports = nextConfig;`}
          />
        </div>

        {/* Cross-Zone Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🧠 Cross-Zone Navigation
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Zone-Aware Link Component</h3>
          <CodeBlock 
            language="tsx"
            code={`// shared/components/ZoneLink.tsx
import Link from 'next/link';
import { useRouter } from 'next/router';

interface ZoneLinkProps {
  href: string;
  zone?: 'marketing' | 'app' | 'admin' | 'api';
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

const ZONE_MAPPINGS = {
  marketing: 'https://www.example.com',
  app: 'https://www.example.com/app',
  admin: 'https://www.example.com/admin',
  api: 'https://api.example.com',
};

export function ZoneLink({ 
  href, 
  zone, 
  children, 
  className,
  external = false 
}: ZoneLinkProps) {
  const router = useRouter();
  const currentZone = getCurrentZone();
  
  // Determine if this is a cross-zone navigation
  const targetZone = zone || getZoneFromHref(href);
  const isCrossZone = targetZone && targetZone !== currentZone;
  
  if (isCrossZone || external) {
    // Use regular anchor for cross-zone navigation
    const fullUrl = zone ? \`\${ZONE_MAPPINGS[zone]}\${href}\` : href;
    
    return (
      <a 
        href={fullUrl}
        className={className}
        // Preserve user session across zones
        onClick={(e) => {
          if (!external) {
            e.preventDefault();
            handleCrossZoneNavigation(fullUrl);
          }
        }}
      >
        {children}
      </a>
    );
  }
  
  // Use Next.js Link for same-zone navigation
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function getCurrentZone(): string {
  if (typeof window === 'undefined') return 'unknown';
  
  const path = window.location.pathname;
  if (path.startsWith('/app')) return 'app';
  if (path.startsWith('/admin')) return 'admin';
  if (window.location.hostname.startsWith('api.')) return 'api';
  return 'marketing';
}

function getZoneFromHref(href: string): string | null {
  if (href.startsWith('/app')) return 'app';
  if (href.startsWith('/admin')) return 'admin';
  if (href.startsWith('/api')) return 'api';
  if (href.startsWith('/')) return 'marketing';
  return null;
}

async function handleCrossZoneNavigation(url: string) {
  // Preserve authentication state
  const token = localStorage.getItem('auth-token');
  if (token) {
    // Set token in cookie for cross-zone access
    document.cookie = \`auth-token=\${token}; path=/; domain=.example.com\`;
  }
  
  // Navigate to new zone
  window.location.href = url;
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Shared Navigation Component</h3>
          <CodeBlock 
            language="tsx"
            code={`// shared/components/GlobalNavigation.tsx
import { ZoneLink } from './ZoneLink';
import { useAuth } from '../hooks/useAuth';

export function GlobalNavigation() {
  const { user, isAuthenticated } = useAuth();
  
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo - always links to marketing home */}
          <ZoneLink href="/" zone="marketing" className="flex items-center">
            <img src="/logo.svg" alt="Logo" className="h-8 w-auto" />
          </ZoneLink>
          
          {/* Main navigation */}
          <div className="hidden md:flex space-x-8">
            <ZoneLink 
              href="/" 
              zone="marketing"
              className="text-gray-700 hover:text-blue-600"
            >
              Home
            </ZoneLink>
            
            <ZoneLink 
              href="/pricing" 
              zone="marketing"
              className="text-gray-700 hover:text-blue-600"
            >
              Pricing
            </ZoneLink>
            
            <ZoneLink 
              href="/blog" 
              zone="marketing"
              className="text-gray-700 hover:text-blue-600"
            >
              Blog
            </ZoneLink>
            
            {isAuthenticated && (
              <ZoneLink 
                href="/dashboard" 
                zone="app"
                className="text-gray-700 hover:text-blue-600"
              >
                Dashboard
              </ZoneLink>
            )}
            
            {user?.role === 'admin' && (
              <ZoneLink 
                href="/" 
                zone="admin"
                className="text-gray-700 hover:text-blue-600"
              >
                Admin
              </ZoneLink>
            )}
          </div>
          
          {/* User menu */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <UserMenu user={user} />
            ) : (
              <div className="space-x-2">
                <ZoneLink 
                  href="/login" 
                  zone="app"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Login
                </ZoneLink>
                <ZoneLink 
                  href="/signup" 
                  zone="app"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Sign Up
                </ZoneLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}`}
          />
        </div>

        {/* Shared State Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Shared State Management
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Cross-Zone Authentication</h3>
          <CodeBlock 
            language="typescript"
            code={`// shared/lib/auth.ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

class CrossZoneAuthManager {
  private static instance: CrossZoneAuthManager;
  private state: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
  };
  
  static getInstance(): CrossZoneAuthManager {
    if (!CrossZoneAuthManager.instance) {
      CrossZoneAuthManager.instance = new CrossZoneAuthManager();
    }
    return CrossZoneAuthManager.instance;
  }
  
  async initialize(): Promise<void> {
    // Check for token in multiple sources
    const token = this.getTokenFromStorage() || this.getTokenFromCookie();
    
    if (token) {
      try {
        const user = await this.validateToken(token);
        this.setState({ user, token, isAuthenticated: true });
      } catch (error) {
        this.clearAuth();
      }
    }
  }
  
  async login(credentials: LoginCredentials): Promise<void> {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    
    const { user, token } = await response.json();
    
    // Store in multiple places for cross-zone access
    this.setTokenInStorage(token);
    this.setTokenInCookie(token);
    
    this.setState({ user, token, isAuthenticated: true });
    
    // Notify other zones of auth state change
    this.broadcastAuthChange();
  }
  
  async logout(): Promise<void> {
    // Clear from all storage locations
    this.clearTokenFromStorage();
    this.clearTokenFromCookie();
    
    this.setState({ user: null, token: null, isAuthenticated: false });
    
    // Notify other zones
    this.broadcastAuthChange();
    
    // Redirect to marketing zone
    window.location.href = 'https://www.example.com/';
  }
  
  private getTokenFromStorage(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth-token');
  }
  
  private getTokenFromCookie(): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(/auth-token=([^;]+)/);
    return match ? match[1] : null;
  }
  
  private setTokenInStorage(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth-token', token);
    }
  }
  
  private setTokenInCookie(token: string): void {
    if (typeof document !== 'undefined') {
      // Set cookie for all subdomains
      document.cookie = \`auth-token=\${token}; path=/; domain=.example.com; secure; samesite=strict\`;
    }
  }
  
  private clearTokenFromStorage(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-token');
    }
  }
  
  private clearTokenFromCookie(): void {
    if (typeof document !== 'undefined') {
      document.cookie = 'auth-token=; path=/; domain=.example.com; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  }
  
  private async validateToken(token: string): Promise<User> {
    const response = await fetch('/api/auth/validate', {
      headers: { Authorization: \`Bearer \${token}\` },
    });
    
    if (!response.ok) {
      throw new Error('Invalid token');
    }
    
    return response.json();
  }
  
  private setState(newState: Partial<AuthState>): void {
    this.state = { ...this.state, ...newState };
  }
  
  private broadcastAuthChange(): void {
    // Use BroadcastChannel for cross-tab communication
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel('auth-state');
      channel.postMessage(this.state);
    }
  }
  
  getState(): AuthState {
    return { ...this.state };
  }
}

export const authManager = CrossZoneAuthManager.getInstance();`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Shared Component Library</h3>
          <CodeBlock 
            language="typescript"
            code={`// shared/package.json
{
  "name": "@company/shared-components",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc && rollup -c",
    "dev": "tsc --watch",
    "publish": "npm publish --access public"
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "next": "^13.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "typescript": "^5.0.0",
    "rollup": "^3.0.0"
  }
}

// shared/src/index.ts
export { GlobalNavigation } from './components/GlobalNavigation';
export { ZoneLink } from './components/ZoneLink';
export { authManager } from './lib/auth';
export { useAuth } from './hooks/useAuth';
export type { User, AuthState } from './types/auth';

// Usage in each zone:
// npm install @company/shared-components
// import { GlobalNavigation, useAuth } from '@company/shared-components';`}
          />
        </div>

        {/* Deployment Strategy */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Deployment Strategy
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Docker Compose for Development</h3>
          <CodeBlock 
            language="yaml"
            code={`# docker-compose.yml
version: '3.8'

services:
  # Marketing Zone
  marketing:
    build:
      context: ./marketing-site
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - NEXT_PUBLIC_API_URL=http://api:3003
    volumes:
      - ./marketing-site:/app
      - /app/node_modules
  
  # App Zone
  app:
    build:
      context: ./app-zone
      dockerfile: Dockerfile
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://user:pass@db:5432/appdb
      - NEXT_PUBLIC_API_URL=http://api:3003
    volumes:
      - ./app-zone:/app
      - /app/node_modules
    depends_on:
      - db
      - redis
  
  # Admin Zone
  admin:
    build:
      context: ./admin-zone
      dockerfile: Dockerfile
    ports:
      - "3002:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://user:pass@db:5432/appdb
      - NEXT_PUBLIC_API_URL=http://api:3003
    volumes:
      - ./admin-zone:/app
      - /app/node_modules
    depends_on:
      - db
  
  # API Zone
  api:
    build:
      context: ./api-zone
      dockerfile: Dockerfile
    ports:
      - "3003:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://user:pass@db:5432/appdb
      - REDIS_URL=redis://redis:6379
    volumes:
      - ./api-zone:/app
      - /app/node_modules
    depends_on:
      - db
      - redis
  
  # Shared Database
  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=appdb
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
  
  # Redis for caching
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
  
  # Nginx for routing
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - marketing
      - app
      - admin
      - api

volumes:
  postgres_data:`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Nginx Configuration</h3>
          <CodeBlock 
            language="nginx"
            code={`# nginx.conf
events {
    worker_connections 1024;
}

http {
    upstream marketing {
        server marketing:3000;
    }
    
    upstream app {
        server app:3001;
    }
    
    upstream admin {
        server admin:3002;
    }
    
    upstream api {
        server api:3003;
    }
    
    server {
        listen 80;
        server_name localhost;
        
        # Marketing zone (default)
        location / {
            proxy_pass http://marketing;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
        
        # App zone
        location /app {
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
        
        # Admin zone
        location /admin {
            proxy_pass http://admin;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
        
        # API zone
        location /api {
            proxy_pass http://api;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Production Deployment (Kubernetes)</h3>
          <CodeBlock 
            language="yaml"
            code={`# k8s/marketing-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: marketing-zone
spec:
  replicas: 3
  selector:
    matchLabels:
      app: marketing-zone
  template:
    metadata:
      labels:
        app: marketing-zone
    spec:
      containers:
      - name: marketing
        image: your-registry/marketing-zone:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: marketing-service
spec:
  selector:
    app: marketing-zone
  ports:
  - port: 80
    targetPort: 3000
  type: ClusterIP
---
# Ingress for routing
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: multi-zone-ingress
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  tls:
  - hosts:
    - example.com
    secretName: example-com-tls
  rules:
  - host: example.com
    http:
      paths:
      - path: /app
        pathType: Prefix
        backend:
          service:
            name: app-service
            port:
              number: 80
      - path: /admin
        pathType: Prefix
        backend:
          service:
            name: admin-service
            port:
              number: 80
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: api-service
            port:
              number: 80
      - path: /
        pathType: Prefix
        backend:
          service:
            name: marketing-service
            port:
              number: 80`}
          />
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Multi-zone Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">✅ Do</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Plan zone boundaries based on team ownership</li>
                <li>• Use shared component libraries for consistency</li>
                <li>• Implement proper cross-zone authentication</li>
                <li>• Set up monitoring for each zone independently</li>
                <li>• Use container orchestration for deployment</li>
                <li>• Implement health checks for each zone</li>
                <li>• Plan for gradual rollouts and rollbacks</li>
                <li>• Document zone responsibilities clearly</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">❌ Don't</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Create too many small zones (increases complexity)</li>
                <li>• Share databases without proper isolation</li>
                <li>• Ignore cross-zone performance implications</li>
                <li>• Forget to handle zone failures gracefully</li>
                <li>• Skip integration testing between zones</li>
                <li>• Use different authentication mechanisms</li>
                <li>• Ignore SEO implications of zone routing</li>
                <li>• Couple zones too tightly together</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">⚡ Key Considerations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Performance</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Minimize cross-zone requests</li>
                  <li>• Use CDN for static assets</li>
                  <li>• Implement proper caching</li>
                  <li>• Monitor zone latency</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Security</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Secure inter-zone communication</li>
                  <li>• Implement proper CORS policies</li>
                  <li>• Use secure cookie settings</li>
                  <li>• Validate zone access permissions</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Maintenance</h4>
                <ul className="text-sm text-yellow-600 dark:text-yellow-400 space-y-1">
                  <li>• Independent deployment pipelines</li>
                  <li>• Zone-specific monitoring</li>
                  <li>• Shared dependency management</li>
                  <li>• Cross-zone testing strategies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}