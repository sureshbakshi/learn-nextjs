import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function CachingRevalidationPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/advanced-full-stack" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Advanced Full-Stack
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Caching & Revalidation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master Next.js caching mechanisms and revalidation strategies for optimal performance.
          </p>
        </div>

        {/* Cache Types Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🗄️ Next.js Cache Types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Request Memoization</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Deduplicates identical requests during a single render pass.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Automatic for fetch() calls</li>
                <li>• React-level optimization</li>
                <li>• Single request lifecycle</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Data Cache</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Persistent cache across requests and deployments.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Server-side fetch() caching</li>
                <li>• Configurable revalidation</li>
                <li>• Survives deployments</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Full Route Cache</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Caches entire route segments at build time.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Static generation</li>
                <li>• Build-time optimization</li>
                <li>• CDN-friendly</li>
              </ul>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Router Cache</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Client-side cache for route segments.
              </p>
              <ul className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                <li>• Client-side navigation</li>
                <li>• Session-based</li>
                <li>• Prefetching support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Cache Examples */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Data Cache Configuration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Force Cache (Default)</h3>
          <CodeBlock 
            language="tsx"
            code={`// Default behavior - cache indefinitely
const response = await fetch('https://api.example.com/posts', {
  cache: 'force-cache' // Default
});

// Equivalent to:
const response = await fetch('https://api.example.com/posts');

// Server Component example
export default async function PostsPage() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json());
  
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">No Store (Always Fresh)</h3>
          <CodeBlock 
            language="tsx"
            code={`// Opt out of caching - fetch on every request
const response = await fetch('https://api.example.com/user-profile', {
  cache: 'no-store'
});

// Real-time data example
export default async function UserDashboard() {
  const user = await fetch('https://api.example.com/user', {
    cache: 'no-store'
  }).then(res => res.json());
  
  const notifications = await fetch('https://api.example.com/notifications', {
    cache: 'no-store'
  }).then(res => res.json());
  
  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <div>Unread: {notifications.unread}</div>
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Time-based Revalidation</h3>
          <CodeBlock 
            language="tsx"
            code={`// Revalidate every 60 seconds
const response = await fetch('https://api.example.com/posts', {
  next: { revalidate: 60 }
});

// Different revalidation times for different data
export default async function BlogPage() {
  // Posts revalidate every 5 minutes
  const posts = await fetch('https://api.example.com/posts', {
    next: { revalidate: 300 }
  }).then(res => res.json());
  
  // Comments revalidate every 30 seconds
  const comments = await fetch('https://api.example.com/comments', {
    next: { revalidate: 30 }
  }).then(res => res.json());
  
  return (
    <div>
      <PostList posts={posts} />
      <CommentSection comments={comments} />
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Tag-based Revalidation</h3>
          <CodeBlock 
            language="tsx"
            code={`// Tag data for selective revalidation
const response = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
});

// Multiple tags
const userPosts = await fetch(\`https://api.example.com/users/\${userId}/posts\`, {
  next: { tags: ['posts', \`user-\${userId}\`] }
});

// In a Server Action or API Route
import { revalidateTag } from 'next/cache';

export async function createPost(formData: FormData) {
  'use server';
  
  // Create post logic...
  await createPostInDB(formData);
  
  // Revalidate all data tagged with 'posts'
  revalidateTag('posts');
}`}
          />
        </div>

        {/* Revalidation Strategies */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Revalidation Strategies
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Path-based Revalidation</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/actions/posts.ts
import { revalidatePath } from 'next/cache';

export async function updatePost(id: string, data: FormData) {
  'use server';
  
  await updatePostInDB(id, data);
  
  // Revalidate specific paths
  revalidatePath('/blog');
  revalidatePath(\`/blog/\${id}\`);
  
  // Revalidate with layout option
  revalidatePath('/blog', 'layout'); // Revalidates all nested routes
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">On-demand Revalidation API</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/api/revalidate/route.ts
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { path, tag, secret } = await request.json();
  
  // Validate secret token
  if (secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }
  
  try {
    if (path) {
      revalidatePath(path);
    }
    
    if (tag) {
      revalidateTag(tag);
    }
    
    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json(
      { message: 'Error revalidating' },
      { status: 500 }
    );
  }
}

// Usage from external webhook
// POST /api/revalidate
// { "path": "/blog", "secret": "your-secret" }`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Advanced Cache Control</h3>
          <CodeBlock 
            language="tsx"
            code={`// Conditional caching based on environment
const isDev = process.env.NODE_ENV === 'development';

const response = await fetch('https://api.example.com/data', {
  cache: isDev ? 'no-store' : 'force-cache',
  next: isDev ? undefined : { revalidate: 3600 }
});

// Cache with custom headers
const response = await fetch('https://api.example.com/data', {
  headers: {
    'Authorization': \`Bearer \${token}\`,
    'Cache-Control': 'max-age=3600'
  },
  next: { revalidate: 3600, tags: ['user-data'] }
});

// Unstable_cache for non-fetch data
import { unstable_cache } from 'next/cache';

const getCachedUser = unstable_cache(
  async (userId: string) => {
    return await db.user.findUnique({ where: { id: userId } });
  },
  ['user'],
  {
    tags: ['users'],
    revalidate: 3600
  }
);

export default async function UserProfile({ userId }: { userId: string }) {
  const user = await getCachedUser(userId);
  return <div>{user.name}</div>;
}`}
          />
        </div>

        {/* Cache Debugging */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🐛 Cache Debugging & Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Debugging Tips</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use Next.js DevTools to inspect cache</li>
                <li>• Add logging to track cache hits/misses</li>
                <li>• Check Network tab for cache headers</li>
                <li>• Use \`next build --debug\` for cache analysis</li>
                <li>• Monitor cache performance in production</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Best Practices</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Use appropriate cache strategies per data type</li>
                <li>• Implement proper error handling for cache misses</li>
                <li>• Tag related data for efficient revalidation</li>
                <li>• Monitor cache hit rates and adjust accordingly</li>
                <li>• Consider cache warming for critical paths</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Cache Strategy Decision Tree</h4>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <div>📊 <strong>Static data:</strong> Use default caching (force-cache)</div>
              <div>⏱️ <strong>Semi-static data:</strong> Use time-based revalidation (60s - 1hr)</div>
              <div>🔄 <strong>User-generated content:</strong> Use tag-based revalidation</div>
              <div>⚡ <strong>Real-time data:</strong> Use no-store or very short revalidation (5-30s)</div>
              <div>👤 <strong>User-specific data:</strong> Use no-store or session-based caching</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}