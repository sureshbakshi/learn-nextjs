import { Metadata } from 'next';
import LearningCard from '@/components/ui/LearningCard';
import CodeBlock from '@/components/ui/CodeBlock';

export const metadata: Metadata = {
  title: 'Middleware & Edge Functions - Next.js Advanced Learning',
  description: 'Learn about Next.js middleware and edge functions for routing, auth, and performance optimization.',
};

export default function MiddlewareEdgePage() {
  const middlewareCode = `// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  
  // Auth redirect example
  if (!request.cookies.get('token') && url.pathname.startsWith('/dashboard')) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  
  // A/B testing example
  if (url.pathname === '/') {
    const variant = Math.random() > 0.5 ? 'a' : 'b';
    url.pathname = \`/variant-\${variant}\`;
    return NextResponse.rewrite(url);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/']
};`;

  const edgeApiCode = `// app/api/edge/route.ts
export const runtime = 'edge';

export async function GET() {
  const data = {
    message: 'Hello from Edge Runtime!',
    timestamp: new Date().toISOString(),
    region: process.env.VERCEL_REGION || 'unknown'
  };
  
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    }
  });
}`;

  const edgeFunctionCode = `// Edge Function with geolocation
export const runtime = 'edge';

export async function GET(request: Request) {
  const { geo } = request;
  
  return new Response(JSON.stringify({
    country: geo?.country || 'Unknown',
    region: geo?.region || 'Unknown',
    city: geo?.city || 'Unknown',
    latitude: geo?.latitude || 'Unknown',
    longitude: geo?.longitude || 'Unknown'
  }), {
    headers: { 'Content-Type': 'application/json' }
  });
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Middleware & Edge Functions</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Learn how to use Next.js middleware for routing, authentication, and edge functions for global performance.
        </p>
      </div>

      <div className="grid gap-8">
        <LearningCard
          title="Middleware Basics"
          description="Middleware runs before requests are completed, perfect for auth, redirects, and request modification."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Runs on Edge Runtime (fast cold starts)</li>
              <li>Executes before route handlers and pages</li>
              <li>Can modify requests and responses</li>
              <li>Perfect for auth checks, redirects, and A/B testing</li>
            </ul>
            <CodeBlock code={middlewareCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Edge API Routes"
          description="API routes that run on the Edge Runtime for better performance and global distribution."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Benefits:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Faster cold starts (V8 isolates vs Node.js)</li>
              <li>Global distribution</li>
              <li>Lower latency</li>
              <li>Limited Node.js APIs (Web APIs only)</li>
            </ul>
            <CodeBlock code={edgeApiCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Edge Functions with Geolocation"
          description="Access user's geographic information for personalization and regional content."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Use Cases:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Regional content delivery</li>
              <li>Localization</li>
              <li>Compliance with regional laws</li>
              <li>Performance optimization</li>
            </ul>
            <CodeBlock code={edgeFunctionCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Common Pitfalls"
          description="Avoid these common mistakes when working with middleware and edge functions."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Common Mistakes:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-red-700 dark:text-red-300">
                <li>Using Node.js APIs in edge runtime</li>
                <li>Heavy computation in middleware (runs on every request)</li>
                <li>Not setting proper matcher patterns</li>
                <li>Forgetting to handle edge cases in redirects</li>
                <li>Not considering cold start performance</li>
              </ul>
            </div>
          </div>
        </LearningCard>
      </div>
    </div>
  );
}