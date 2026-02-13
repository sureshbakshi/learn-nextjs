import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function AdvancedFullStackPage() {
  const advancedTopics = [
    {
      title: "Server Actions",
      description: "Handle form submissions and database mutations directly from the server without API routes.",
      href: "/server-actions",
      concepts: ["use server", "Form actions", "Progressive enhancement", "RPC patterns"]
    },
    {
      title: "Authentication Systems",
      description: "Implement user login with Auth.js (NextAuth.js), Clerk, or custom authentication.",
      href: "/auth-patterns",
      concepts: ["NextAuth.js", "JWT tokens", "Session management", "OAuth providers"]
    },
    {
      title: "Middleware & Edge Functions",
      description: "Intercept requests for redirects, authentication checks, and edge computing.",
      href: "/middleware-edge",
      concepts: ["middleware.ts", "Edge runtime", "Request interception", "Geographic routing"]
    },
    {
      title: "Caching & Revalidation",
      description: "Deep dive into Next.js Data Cache, revalidatePath, and advanced caching strategies.",
      href: "/advanced-full-stack/caching-revalidation",
      concepts: ["Data Cache", "revalidatePath", "revalidateTag", "Cache strategies"]
    },
    {
      title: "Internationalization (i18n)",
      description: "Set up multi-language support with routing, translations, and localization.",
      href: "/advanced-full-stack/internationalization",
      concepts: ["Locale routing", "Translation files", "Date/number formatting", "RTL support"]
    },
    {
      title: "Edge Functions",
      description: "Run serverless code closer to users for lower latency and better performance.",
      href: "/advanced-full-stack/edge-functions",
      concepts: ["Edge runtime", "Geographic distribution", "Cold starts", "V8 isolates"]
    },
    {
      title: "Parallel & Intercepting Routes",
      description: "Advanced routing patterns for complex UI layouts and modal implementations.",
      href: "/advanced-full-stack/advanced-routing",
      concepts: ["@folder slots", "Intercepting routes", "Modal patterns", "Parallel loading"]
    },
    {
      title: "Database Integration",
      description: "Connect to databases using Prisma, Drizzle ORM, or direct database connections.",
      href: "/advanced-full-stack/database-integration",
      concepts: ["Prisma ORM", "Database migrations", "Connection pooling", "Query optimization"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Advanced: Full-Stack & Optimization
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master full-stack development patterns, advanced optimizations, and enterprise-level features.
          </p>
        </div>

        {/* Full-Stack Architecture Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🏢 Full-Stack Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-2xl mb-2">🌐</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Frontend</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>React Server Components</li>
                <li>Client Components</li>
                <li>Streaming & Suspense</li>
                <li>Progressive Enhancement</li>
              </ul>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-2xl mb-2">⚙️</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Backend</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>Server Actions</li>
                <li>API Routes</li>
                <li>Database Integration</li>
                <li>Authentication</li>
              </ul>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Edge</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>Middleware</li>
                <li>Edge Functions</li>
                <li>CDN Integration</li>
                <li>Geographic Routing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Server Actions Example */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📝 Server Actions: Form to Database
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Server Action</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/actions/posts.ts
'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  
  try {
    const post = await prisma.post.create({
      data: { title, content }
    });
    
    revalidatePath('/blog');
    redirect(\`/blog/\${post.id}\`);
  } catch (error) {
    throw new Error('Failed to create post');
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Form Component</h3>
          <CodeBlock 
            language="tsx"
            code={`// components/PostForm.tsx
import { createPost } from '@/app/actions/posts';

export default function PostForm() {
  return (
    <form action={createPost} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium">
          Title
        </label>
        <input
          type="text"
          name="title"
          id="title"
          required
          className="mt-1 block w-full rounded-md border-gray-300"
        />
      </div>
      
      <div>
        <label htmlFor="content" className="block text-sm font-medium">
          Content
        </label>
        <textarea
          name="content"
          id="content"
          rows={4}
          required
          className="mt-1 block w-full rounded-md border-gray-300"
        />
      </div>
      
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
      >
        Create Post
      </button>
    </form>
  );
}`}
          />
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {advancedTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Advanced Patterns */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎨 Advanced Patterns & Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Architecture Patterns</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Repository pattern for data access</li>
                <li>• Service layer for business logic</li>
                <li>• Dependency injection patterns</li>
                <li>• Event-driven architecture</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance Optimization</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Smart caching strategies</li>
                <li>• Database query optimization</li>
                <li>• Edge function deployment</li>
                <li>• Bundle size optimization</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Security & Auth</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• CSRF protection</li>
                <li>• Rate limiting</li>
                <li>• Input validation</li>
                <li>• Secure headers</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Scalability</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Horizontal scaling patterns</li>
                <li>• Database sharding</li>
                <li>• Microservice architecture</li>
                <li>• Load balancing strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}