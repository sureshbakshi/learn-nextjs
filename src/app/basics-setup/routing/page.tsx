import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function RoutingPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/basics-setup" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Basics & Setup
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            🛣️ File-based Routing
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master Next.js routing by creating routes through file and folder structure.
          </p>
        </div>

        {/* Basic Routing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            📁 Basic File-based Routing
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Simple Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">File Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── page.tsx          # / (home)
├── about/
│   └── page.tsx      # /about
├── contact/
│   └── page.tsx      # /contact
└── blog/
    ├── page.tsx      # /blog
    └── authors/
        └── page.tsx  # /blog/authors`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Route Examples</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
      <p>Learn more about our company.</p>
    </div>
  );
}

// Accessible at: /about`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Route Groups</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Organizing Routes</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── (auth)/           # Route group (not in URL)
│   ├── login/
│   │   └── page.tsx  # /login
│   ├── register/
│   │   └── page.tsx  # /register
│   └── layout.tsx    # Shared auth layout
├── (dashboard)/
│   ├── analytics/
│   │   └── page.tsx  # /analytics
│   ├── settings/
│   │   └── page.tsx  # /settings
│   └── layout.tsx    # Shared dashboard layout
└── page.tsx          # /`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Auth Layout Example</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/(auth)/layout.tsx
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Welcome</h1>
        </div>
        {children}
      </div>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Routes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Dynamic Routes
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Single Dynamic Segment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">File Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── blog/
│   ├── page.tsx          # /blog
│   └── [slug]/
│       └── page.tsx      # /blog/[slug]
├── users/
│   └── [id]/
│       ├── page.tsx      # /users/[id]
│       └── edit/
│           └── page.tsx  # /users/[id]/edit
└── products/
    └── [category]/
        └── [id]/
            └── page.tsx  # /products/[category]/[id]`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Dynamic Route Component</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/blog/[slug]/page.tsx
interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;
  
  return (
    <div>
      <h1>Blog Post: {slug}</h1>
      <p>Content for blog post with slug: {slug}</p>
    </div>
  );
}

// Matches: /blog/my-first-post, /blog/hello-world, etc.`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Catch-all Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Catch-all Segments</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── docs/
│   └── [...slug]/
│       └── page.tsx      # /docs/a, /docs/a/b, /docs/a/b/c
├── shop/
│   └── [[...slug]]/
│       └── page.tsx      # /shop, /shop/a, /shop/a/b
└── api/
    └── [...path]/
        └── route.ts      # /api/a, /api/a/b, /api/a/b/c`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Catch-all Component</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/docs/[...slug]/page.tsx
interface DocsPageProps {
  params: {
    slug: string[];
  };
}

export default function DocsPage({ params }: DocsPageProps) {
  const { slug } = params;
  const path = slug.join('/');
  
  return (
    <div>
      <h1>Documentation</h1>
      <p>Current path: /{path}</p>
      <ul>
        {slug.map((segment, index) => (
          <li key={index}>Segment {index + 1}: {segment}</li>
        ))}
      </ul>
    </div>
  );
}

// /docs/getting-started/installation
// slug = ['getting-started', 'installation']`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Parallel Routes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔀 Parallel & Intercepting Routes
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Parallel Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">File Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── dashboard/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── @analytics/
│   │   ├── page.tsx
│   │   └── loading.tsx
│   ├── @team/
│   │   ├── page.tsx
│   │   └── error.tsx
│   └── @revenue/
│       └── page.tsx`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Dashboard Layout</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  analytics,
  team,
  revenue,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
  revenue: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>{children}</div>
      <div className="space-y-4">
        {analytics}
        {team}
        {revenue}
      </div>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Intercepting Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Modal Patterns</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── feed/
│   ├── page.tsx
│   └── (..)photo/
│       └── [id]/
│           └── page.tsx  # Intercepts /photo/[id]
├── photo/
│   └── [id]/
│       └── page.tsx      # Direct access
└── @modal/
    └── (..)photo/
        └── [id]/
            └── page.tsx  # Modal version`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Intercepting Conventions</h4>
                  <CodeBlock 
                    language="text"
                    code={`# Intercepting Patterns:

(.)folder     # Same level
(..)folder    # One level up
(..)(..)folder # Two levels up
(...)folder   # From root app/

# Examples:
app/
├── feed/
│   ├── (..)photo/    # Intercepts ../photo
│   └── (...)settings/ # Intercepts /settings
├── photo/
└── settings/`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Route Handlers */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔌 API Route Handlers
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic API Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">File Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
└── api/
    ├── users/
    │   ├── route.ts      # /api/users
    │   └── [id]/
    │       └── route.ts  # /api/users/[id]
    ├── posts/
    │   ├── route.ts      # /api/posts
    │   └── [slug]/
    │       └── route.ts  # /api/posts/[slug]
    └── auth/
        ├── login/
        │   └── route.ts  # /api/auth/login
        └── register/
            └── route.ts  # /api/auth/register`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">API Route Example</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  const users = await fetchUsers();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const user = await createUser(body);
  return NextResponse.json(user, { status: 201 });
}

// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await fetchUser(params.id);
  return NextResponse.json(user);
}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Routing Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Organization</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use route groups for logical organization</li>
                <li>• Keep related components close to routes</li>
                <li>• Use descriptive folder names</li>
                <li>• Implement consistent naming conventions</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use loading.tsx for better UX</li>
                <li>• Implement error.tsx for error handling</li>
                <li>• Leverage parallel routes for complex layouts</li>
                <li>• Use intercepting routes for modals</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">SEO & Accessibility</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use semantic URL structures</li>
                <li>• Implement proper metadata</li>
                <li>• Add not-found.tsx for 404 pages</li>
                <li>• Use meaningful route names</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Type Safety</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Define proper TypeScript interfaces</li>
                <li>• Use typed params and searchParams</li>
                <li>• Implement proper error boundaries</li>
                <li>• Validate dynamic route parameters</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}