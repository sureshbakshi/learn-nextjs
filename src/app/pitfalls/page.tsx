import { Metadata } from 'next';
import LearningCard from '@/components/ui/LearningCard';
import CodeBlock from '@/components/ui/CodeBlock';

export const metadata: Metadata = {
  title: 'Common Pitfalls - Next.js Advanced Learning',
  description: 'Learn about common pitfalls and mistakes to avoid when developing with Next.js.',
};

export default function PitfallsPage() {
  const serverClientMixupCode = `// ❌ BAD: Mixing server and client patterns
'use client'; // This makes it a client component
import { cookies } from 'next/headers'; // Server-only API!

export default function BadComponent() {
  // This will cause an error!
  const cookieStore = cookies();
  return <div>This won't work!</div>;
}

// ✅ GOOD: Separate server and client concerns
// server-component.tsx (Server Component)
import { cookies } from 'next/headers';

export default async function ServerComponent() {
  const cookieStore = cookies();
  const theme = cookieStore.get('theme')?.value || 'light';
  
  // Pass data to client component
  return <ClientComponent initialTheme={theme} />;
}

// client-component.tsx (Client Component)
'use client';
import { useState } from 'react';

interface Props {
  initialTheme: string;
}

export default function ClientComponent({ initialTheme }: Props) {
  const [theme, setTheme] = useState(initialTheme);
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle theme
      </button>
    </div>
  );
}`;

  const fetchCachingMistakesCode = `// ❌ BAD: Misunderstanding fetch caching
// This won't work as expected
export default async function BadCaching() {
  // These conflicting options will cause issues
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store',     // Don't cache
    next: { revalidate: 60 } // But also revalidate every 60s? ❌
  });
  
  return <div>{JSON.stringify(data)}</div>;
}

// ✅ GOOD: Proper fetch caching strategies
// For SSR (always fresh data)
export async function getServerSideData() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Always fetch fresh data
  });
  return data.json();
}

// For ISR (cached with revalidation)
export async function getISRData() {
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  return data.json();
}

// For static data (cached indefinitely)
export async function getStaticData() {
  const data = await fetch('https://api.example.com/static-data', {
    cache: 'force-cache' // Cache indefinitely
  });
  return data.json();
}`;

  const dynamicRoutingMistakesCode = `// ❌ BAD: Incorrect dynamic routing
// File: app/posts/[id]/page.tsx
export default function PostPage({ params }) {
  // Assuming params.id is always a string - dangerous!
  const postId = parseInt(params.id); // What if id is undefined?
  
  // Not handling loading states
  const [post, setPost] = useState(); // Undefined initially
  
  useEffect(() => {
    fetch(\`/api/posts/\${postId}\`)
      .then(res => res.json())
      .then(setPost);
  }, [postId]);
  
  // This will crash if post is undefined!
  return <h1>{post.title}</h1>;
}

// ✅ GOOD: Proper dynamic routing with error handling
// File: app/posts/[id]/page.tsx
import { notFound } from 'next/navigation';

interface Props {
  params: { id: string };
}

export default async function PostPage({ params }: Props) {
  // Validate the ID
  const postId = parseInt(params.id);
  if (isNaN(postId)) {
    notFound(); // Show 404 page
  }
  
  try {
    const post = await fetch(\`https://api.example.com/posts/\${postId}\`, {
      next: { revalidate: 3600 }
    });
    
    if (!post.ok) {
      if (post.status === 404) {
        notFound();
      }
      throw new Error('Failed to fetch post');
    }
    
    const postData = await post.json();
    
    return (
      <article>
        <h1>{postData.title}</h1>
        <p>{postData.content}</p>
      </article>
    );
  } catch (error) {
    // This will be caught by the nearest error boundary
    throw new Error('Failed to load post');
  }
}

// Generate static params for better performance
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json());
  
  return posts.map((post: any) => ({
    id: post.id.toString(),
  }));
}`;

  const environmentVariablesMistakesCode = `// ❌ BAD: Exposing secrets to the client
// .env.local
NEXT_PUBLIC_API_SECRET=secret123  // ❌ Exposed to client!
NEXT_PUBLIC_DATABASE_URL=postgres://... // ❌ Dangerous!

// In a client component
'use client';
export default function BadComponent() {
  // These are exposed to the browser!
  const secret = process.env.NEXT_PUBLIC_API_SECRET;
  const dbUrl = process.env.NEXT_PUBLIC_DATABASE_URL;
  
  return <div>Secret: {secret}</div>; // ❌ Visible to everyone!
}

// ✅ GOOD: Proper environment variable usage
// .env.local
API_SECRET=secret123              // ✅ Server-only
DATABASE_URL=postgres://...       // ✅ Server-only
NEXT_PUBLIC_APP_NAME=MyApp        // ✅ Safe to expose
NEXT_PUBLIC_API_BASE_URL=https://api.example.com // ✅ Safe to expose

// Server component or API route
export default async function ServerComponent() {
  // These are only available on the server
  const secret = process.env.API_SECRET;
  const dbUrl = process.env.DATABASE_URL;
  
  const data = await fetch('https://api.example.com/data', {
    headers: {
      'Authorization': \`Bearer \${secret}\`
    }
  });
  
  return <div>Data loaded securely</div>;
}

// Client component with safe env vars
'use client';
export default function ClientComponent() {
  // Only NEXT_PUBLIC_ variables are available here
  const appName = process.env.NEXT_PUBLIC_APP_NAME;
  const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  
  return <div>Welcome to {appName}</div>;
}`;

  const middlewareMistakesCode = `// ❌ BAD: Heavy computation in middleware
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // ❌ BAD: Heavy database operations
  const user = await db.user.findUnique({ // This runs on EVERY request!
    where: { id: getUserIdFromToken(request) }
  });
  
  // ❌ BAD: Complex computations
  const recommendations = calculateRecommendations(user); // Expensive!
  
  // ❌ BAD: Multiple external API calls
  const weatherData = await fetch('https://api.weather.com/...');
  const newsData = await fetch('https://api.news.com/...');
  
  return NextResponse.next();
}

// ✅ GOOD: Lightweight middleware
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJWT } from './lib/jwt';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Simple auth check
  if (pathname.startsWith('/dashboard')) {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    // Quick token validation (no DB calls)
    try {
      verifyJWT(token); // Fast cryptographic verification
    } catch {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  // Simple header modifications
  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  
  return response;
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
};`;

  const hydrationMismatchCode = `// ❌ BAD: Hydration mismatch
export default function BadComponent() {
  // This will be different on server vs client!
  const timestamp = new Date().toISOString();
  const randomId = Math.random().toString();
  
  return (
    <div>
      <p>Generated at: {timestamp}</p> {/* ❌ Different on server/client */}
      <div id={randomId}>Random content</div> {/* ❌ Different IDs */}
    </div>
  );
}

// ✅ GOOD: Consistent server/client rendering
'use client';
import { useState, useEffect } from 'react';

export default function GoodComponent() {
  const [timestamp, setTimestamp] = useState<string | null>(null);
  const [randomId, setRandomId] = useState<string | null>(null);
  
  useEffect(() => {
    // Set dynamic values only on the client
    setTimestamp(new Date().toISOString());
    setRandomId(Math.random().toString());
  }, []);
  
  return (
    <div>
      {/* Show loading state during hydration */}
      <p>Generated at: {timestamp || 'Loading...'}</p>
      <div id={randomId || 'loading'}>Content</div>
    </div>
  );
}

// Alternative: Use suppressHydrationWarning for specific cases
export function TimestampComponent() {
  return (
    <div suppressHydrationWarning>
      {new Date().toISOString()}
    </div>
  );
}`;

  const imageOptimizationMistakesCode = `// ❌ BAD: Not configuring image domains
// next.config.js
module.exports = {
  // Missing image configuration!
};

// Component using external images
import Image from 'next/image';

export default function BadImages() {
  return (
    <div>
      {/* This will fail! */}
      <Image 
        src="https://external-site.com/image.jpg" 
        alt="External image"
        width={500}
        height={300}
      />
    </div>
  );
}

// ✅ GOOD: Proper image configuration
// next.config.js
module.exports = {
  images: {
    domains: ['external-site.com', 'cdn.example.com'],
    // Or use remotePatterns for more control
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.amazonaws.com',
        port: '',
        pathname: '/images/**',
      },
    ],
    // Optimize for different formats
    formats: ['image/webp', 'image/avif'],
  },
};

// Component with proper image optimization
import Image from 'next/image';

export default function GoodImages() {
  return (
    <div>
      {/* Optimized external image */}
      <Image 
        src="https://external-site.com/image.jpg" 
        alt="External image"
        width={500}
        height={300}
        priority // For above-the-fold images
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
      />
      
      {/* Responsive image */}
      <Image 
        src="/local-image.jpg" 
        alt="Local image"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Common Pitfalls</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Learn about common mistakes and pitfalls to avoid when developing with Next.js, and how to fix them.
        </p>
      </div>

      <div className="grid gap-8">
        <LearningCard
          title="Server vs Client Component Confusion"
          description="One of the most common mistakes is mixing server and client component patterns."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Common Mistake:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Trying to use server-only APIs like cookies() or headers() in client components, or using client-only features like useState in server components.
              </p>
            </div>
            <CodeBlock code={serverClientMixupCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Fetch Caching Misunderstandings"
          description="Next.js fetch caching has specific rules that are often misunderstood."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Common Mistake:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Using conflicting cache options or not understanding the difference between cache: 'no-store' and next: {'{'}revalidate{'}'} options.
              </p>
            </div>
            <CodeBlock code={fetchCachingMistakesCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Dynamic Routing Errors"
          description="Common mistakes when working with dynamic routes and parameters."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Common Mistake:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Not validating route parameters, not handling loading states, or not implementing proper error handling for invalid routes.
              </p>
            </div>
            <CodeBlock code={dynamicRoutingMistakesCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Environment Variables Security"
          description="Accidentally exposing sensitive information through environment variables."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Security Risk:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Using NEXT_PUBLIC_ prefix for sensitive data like API secrets or database URLs, which exposes them to the client.
              </p>
            </div>
            <CodeBlock code={environmentVariablesMistakesCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Middleware Performance Issues"
          description="Common performance problems in middleware that can slow down your entire application."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Performance Issue:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Running heavy computations, database queries, or multiple API calls in middleware, which executes on every request.
              </p>
            </div>
            <CodeBlock code={middlewareMistakesCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Hydration Mismatches"
          description="When server-rendered content doesn't match client-rendered content."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Hydration Error:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Using values that differ between server and client (like timestamps, random numbers, or browser-specific APIs) during initial render.
              </p>
            </div>
            <CodeBlock code={hydrationMismatchCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Image Optimization Mistakes"
          description="Common errors when configuring and using Next.js Image optimization."
        >
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ Configuration Error:</h4>
              <p className="text-sm text-red-700 dark:text-red-300">
                Not configuring external image domains in next.config.js, which prevents image optimization and causes runtime errors.
              </p>
            </div>
            <CodeBlock code={imageOptimizationMistakesCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Prevention Checklist"
          description="Essential checklist to avoid common Next.js pitfalls."
        >
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Best Practices Checklist:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-green-700 dark:text-green-300">
                <li>Keep server and client components separate</li>
                <li>Understand fetch caching behavior</li>
                <li>Validate dynamic route parameters</li>
                <li>Never expose secrets with NEXT_PUBLIC_</li>
                <li>Keep middleware lightweight</li>
                <li>Avoid hydration mismatches</li>
                <li>Configure image domains properly</li>
                <li>Use TypeScript for better error catching</li>
                <li>Test in production-like environments</li>
                <li>Monitor performance and errors</li>
              </ul>
            </div>
          </div>
        </LearningCard>
      </div>
    </div>
  );
}