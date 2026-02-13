import Link from "next/link";
import { Suspense } from "react";
import ServerTimeDisplay from "@/components/examples/ServerTimeDisplay";
import LearningCard from "@/components/ui/LearningCard";

// This is a Server Component by default in App Router
export default function Home() {
  const learningTopics = [
    {




      title: "Basics & Setup",
      description: "Start with fundamentals: installation, project structure, routing, navigation, layouts, and styling.",
      href: "/basics-setup",
      concepts: ["Installation", "Project Structure", "File-based Routing", "Asset Optimization"]
    },
    {




      title: "Intermediate: Data Fetching & Rendering",
      description: "Master SSR, SSG, ISR, React Server Components, dynamic routes, and API routes.",
      href: "/intermediate",
      concepts: ["SSR", "SSG", "ISR", "React Server Components"]
    },
    {




      title: "Advanced: Full-Stack & Optimization",
      description: "Server Actions, authentication, middleware, caching, i18n, and advanced routing patterns.",
      href: "/advanced-full-stack",
      concepts: ["Server Actions", "Authentication", "Middleware", "Caching & Revalidation"]
    },
    {




      title: "Architecture & Internals",
      description: "Deep dive into request lifecycle, custom servers, hydration internals, and Next.js config mastery.",
      href: "/architecture-internals",
      concepts: ["Request Lifecycle", "Custom Server", "Hydration Internals", "Config Mastery"]
    },
    {




      title: "Enterprise Scaling",
      description: "Bundle analysis, advanced caching, instrumentation, multi-tenant, and multi-zone architectures.",
      href: "/enterprise-scaling",
      concepts: ["Bundle Analysis", "Advanced Caching", "Multi-tenant", "Multi-zone"]
    },
    {




      title: "Production Ecosystem",
      description: "Database integration, testing strategies, SEO optimization, and production deployment.",
      href: "/production-ecosystem",
      concepts: ["Database ORM", "Testing Strategy", "SEO & Metadata", "Production Deployment"]
    },
    {




      title: "Server vs Client Components",
      description: "Learn the fundamental difference between server and client components, when to use each, and common pitfalls.",
      href: "/server-client-components",
      concepts: ["Server Components", "Client Components", "use client directive", "Hydration"]
    },
    {
      title: "Common Pitfalls",
      description: "Understand common mistakes and how to avoid them in Next.js development.",
      href: "/pitfalls",
      concepts: ["Hydration Errors", "Memory Leaks", "SEO Issues", "Performance Anti-patterns"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">

            Next.js Comprehensive Learning
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">


            Complete Next.js curriculum from beginner basics to enterprise-level patterns. 
            Master installation, data fetching, full-stack development, architecture internals, 
            scaling strategies, and production deployment.
          </p>
          
          {/* Server Component Example */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-8">
            <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">
              🚀 Server Component in Action
            </h3>
            <Suspense fallback={<div className="text-sm text-gray-500">Loading server time...</div>}>
              <ServerTimeDisplay />
            </Suspense>
          </div>
        </div>

        {/* Learning Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {learningTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Quick Start Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Quick Start Guide
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Explore Server vs Client Components
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Start with understanding the fundamental difference between server and client components.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Learn Data Fetching Patterns
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Master SSR, ISR, SSG, and caching strategies with practical examples.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Practice with Real Examples
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Each section includes both best practices and common pitfalls to avoid.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
