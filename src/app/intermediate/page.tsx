import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function IntermediatePage() {
  const intermediateTopics = [
    {
      title: "Rendering Strategies",
      description: "Master SSR, SSG, ISR, and React Server Components for optimal performance.",
      href: "/intermediate/rendering-strategies",
      concepts: ["Server-Side Rendering", "Static Site Generation", "Incremental Static Regeneration", "React Server Components"]
    },
    {
      title: "Dynamic Routes",
      description: "Handle variable URLs with square bracket syntax and catch-all routes.",
      href: "/intermediate/dynamic-routes",
      concepts: ["[slug] syntax", "[...slug] catch-all", "[[...slug]] optional", "Route parameters"]
    },
    {
      title: "API Routes",
      description: "Create backend endpoints within your Next.js project for full-stack development.",
      href: "/intermediate/api-routes",
      concepts: ["Route handlers", "HTTP methods", "Request/Response", "API middleware"]
    },
    {
      title: "Streaming & Suspense",
      description: "Load parts of a page progressively to improve perceived speed and user experience.",
      href: "/streaming-suspense",
      concepts: ["React Suspense", "loading.js", "Progressive loading", "Streaming SSR"]
    },
    {
      title: "Advanced Data Fetching",
      description: "Deep dive into data fetching patterns, caching, and revalidation strategies.",
      href: "/data-fetching",
      concepts: ["fetch API", "Cache strategies", "Revalidation", "Error handling"]
    },
    {
      title: "Metadata & SEO",
      description: "Implement dynamic metadata, Open Graph images, and SEO optimization.",
      href: "/intermediate/metadata-seo",
      concepts: ["generateMetadata", "Open Graph", "Twitter Cards", "Structured data"]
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
            Intermediate: Data Fetching & Rendering
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Master advanced data fetching patterns, rendering strategies, and performance optimization techniques.
          </p>
        </div>

        {/* Rendering Strategies Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Rendering Strategies Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-4 font-semibold text-gray-900 dark:text-white">Strategy</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-900 dark:text-white">When to Use</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-900 dark:text-white">Performance</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-900 dark:text-white">Data Freshness</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 dark:text-gray-300">
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 px-4 font-medium">SSG</td>
                  <td className="py-2 px-4">Static content, marketing pages</td>
                  <td className="py-2 px-4 text-green-600">✓ Fastest</td>
                  <td className="py-2 px-4 text-yellow-600">Build time</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 px-4 font-medium">ISR</td>
                  <td className="py-2 px-4">Semi-static content, blogs</td>
                  <td className="py-2 px-4 text-green-600">✓ Fast</td>
                  <td className="py-2 px-4 text-blue-600">Configurable</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 px-4 font-medium">SSR</td>
                  <td className="py-2 px-4">Dynamic content, user-specific</td>
                  <td className="py-2 px-4 text-yellow-600">Moderate</td>
                  <td className="py-2 px-4 text-green-600">✓ Real-time</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-medium">RSC</td>
                  <td className="py-2 px-4">Server-heavy logic, reduced JS</td>
                  <td className="py-2 px-4 text-green-600">✓ Optimized</td>
                  <td className="py-2 px-4 text-green-600">✓ Real-time</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📝 Quick Example: Different Rendering Patterns
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Static Site Generation (SSG)</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(res => res.json());
  return posts.map((post: any) => ({ slug: post.slug }));
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  // This runs at build time
  const post = await fetch(\`https://api.example.com/posts/\${params.slug}\`)
    .then(res => res.json());
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Incremental Static Regeneration (ISR)</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/products/[id]/page.tsx
export default async function ProductPage({ params }: { params: { id: string } }) {
  // Revalidate every 60 seconds
  const product = await fetch(\`https://api.example.com/products/\${params.id}\`, {
    next: { revalidate: 60 }
  }).then(res => res.json());
  
  return (
    <div>
      <h1>{product.name}</h1>
      <p>Price: {product.price}</p>
      <p>Last updated: {new Date().toLocaleString()}</p>
    </div>
  );
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Server-Side Rendering (SSR)</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/dashboard/page.tsx
export default async function Dashboard() {
  // This runs on every request
  const userData = await fetch('https://api.example.com/user', {
    cache: 'no-store' // Disable caching for real-time data
  }).then(res => res.json());
  
  return (
    <div>
      <h1>Welcome, {userData.name}!</h1>
      <p>Last login: {userData.lastLogin}</p>
    </div>
  );
}`}
          />
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {intermediateTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Performance Tips */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Performance Optimization Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Data Fetching</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use ISR for content that changes occasionally</li>
                <li>• Implement proper caching strategies</li>
                <li>• Leverage React Server Components</li>
                <li>• Optimize database queries</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Rendering</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use Suspense for progressive loading</li>
                <li>• Implement streaming for large pages</li>
                <li>• Minimize client-side JavaScript</li>
                <li>• Optimize images and assets</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}