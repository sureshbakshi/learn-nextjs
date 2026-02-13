import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function NavigationPage() {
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
            🧭 Navigation & Links
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Implement client-side navigation using Link component and useRouter hook.
          </p>
        </div>

        {/* Link Component */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔗 Link Component
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic Link Usage</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Simple Links</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="flex space-x-4">
      <Link href="/">
        Home
      </Link>
      <Link href="/about">
        About
      </Link>
      <Link href="/contact">
        Contact
      </Link>
    </nav>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Styled Links</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Link from 'next/link';

export default function StyledNavigation() {
  return (
    <nav>
      <Link 
        href="/dashboard"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        Dashboard
      </Link>
      
      <Link 
        href="/profile"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        View Profile
      </Link>
    </nav>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Dynamic Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Dynamic Routes</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Link from 'next/link';

interface Post {
  id: string;
  title: string;
  slug: string;
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <Link href={\`/blog/\${post.slug}\`}>
            {post.title}
          </Link>
        </div>
      ))}
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Query Parameters</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`import Link from 'next/link';

export default function SearchResults() {
  return (
    <div>
      {/* Using query object */}
      <Link 
        href={{
          pathname: '/search',
          query: { q: 'nextjs', category: 'tutorials' }
        }}
      >
        Search Next.js Tutorials
      </Link>
      
      {/* Using URL string */}
      <Link href="/search?q=react&sort=date">
        Search React Posts
      </Link>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Link Properties</h3>
              <CodeBlock 
                language="tsx"
                code={`import Link from 'next/link';

export default function AdvancedLinks() {
  return (
    <div className="space-y-4">
      {/* Prefetch control */}
      <Link href="/heavy-page" prefetch={false}>
        Heavy Page (No Prefetch)
      </Link>
      
      {/* Replace instead of push */}
      <Link href="/login" replace>
        Login (Replace History)
      </Link>
      
      {/* Scroll to top */}
      <Link href="/long-page" scroll={false}>
        Long Page (No Scroll)
      </Link>
      
      {/* External link */}
      <Link 
        href="https://nextjs.org" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        Next.js Docs
      </Link>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* useRouter Hook */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🧩 useRouter Hook
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Programmatic Navigation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Basic Navigation</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useRouter } from 'next/navigation';

export default function NavigationButtons() {
  const router = useRouter();
  
  const handleNavigation = () => {
    router.push('/dashboard');
  };
  
  const handleBack = () => {
    router.back();
  };
  
  const handleReplace = () => {
    router.replace('/home');
  };
  
  return (
    <div className="space-x-4">
      <button onClick={handleNavigation}>
        Go to Dashboard
      </button>
      <button onClick={handleBack}>
        Go Back
      </button>
      <button onClick={handleReplace}>
        Replace with Home
      </button>
    </div>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Conditional Navigation</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function ProtectedAction() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  
  const handleAction = async () => {
    if (!user) {
      router.push('/login?redirect=/protected-action');
      return;
    }
    
    try {
      await performAction();
      router.push('/success');
    } catch (error) {
      router.push('/error');
    }
  };
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <button onClick={handleAction}>
      Perform Protected Action
    </button>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Router Methods</h3>
              <CodeBlock 
                language="tsx"
                code={`'use client';
import { useRouter } from 'next/navigation';

export default function RouterMethods() {
  const router = useRouter();
  
  return (
    <div className="space-y-2">
      {/* Navigate to a new route */}
      <button onClick={() => router.push('/about')}>
        router.push('/about')
      </button>
      
      {/* Replace current route */}
      <button onClick={() => router.replace('/home')}>
        router.replace('/home')
      </button>
      
      {/* Go back in history */}
      <button onClick={() => router.back()}>
        router.back()
      </button>
      
      {/* Go forward in history */}
      <button onClick={() => router.forward()}>
        router.forward()
      </button>
      
      {/* Refresh the page */}
      <button onClick={() => router.refresh()}>
        router.refresh()
      </button>
      
      {/* Prefetch a route */}
      <button onClick={() => router.prefetch('/dashboard')}>
        router.prefetch('/dashboard')
      </button>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Route Information */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📊 Route Information Hooks
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">usePathname & useSearchParams</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Current Path</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { usePathname } from 'next/navigation';

export default function ActiveNavigation() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];
  
  return (
    <nav className="flex space-x-4">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={\`px-3 py-2 rounded \${
            pathname === item.href
              ? 'bg-blue-500 text-white'
              : 'text-blue-500 hover:bg-blue-100'
          }\`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Search Parameters</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`'use client';
import { useSearchParams, useRouter } from 'next/navigation';

export default function SearchFilter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const currentQuery = searchParams.get('q') || '';
  const currentCategory = searchParams.get('category') || 'all';
  
  const updateSearch = (query: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    router.push(\`/search?\${params.toString()}\`);
  };
  
  return (
    <div>
      <p>Current query: {currentQuery}</p>
      <p>Current category: {currentCategory}</p>
      <input
        type="text"
        value={currentQuery}
        onChange={(e) => updateSearch(e.target.value)}
        placeholder="Search..."
      />
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">useParams Hook</h3>
              <CodeBlock 
                language="tsx"
                code={`'use client';
import { useParams } from 'next/navigation';

// For route: /blog/[category]/[slug]
export default function BlogPost() {
  const params = useParams();
  
  // params.category and params.slug are available
  const { category, slug } = params;
  
  return (
    <div>
      <h1>Blog Post</h1>
      <p>Category: {category}</p>
      <p>Slug: {slug}</p>
      
      {/* For catch-all routes: /docs/[...slug] */}
      {Array.isArray(params.slug) && (
        <div>
          <h2>Path segments:</h2>
          <ul>
            {params.slug.map((segment, index) => (
              <li key={index}>{segment}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Navigation Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎨 Navigation Patterns
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Breadcrumbs</h3>
              <CodeBlock 
                language="tsx"
                code={`'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);
  
  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    
    return { href, label, isLast: index === pathSegments.length - 1 };
  });
  
  return (
    <nav className="flex items-center space-x-2 text-sm">
      <Link href="/" className="text-blue-600 hover:text-blue-800">
        Home
      </Link>
      
      {breadcrumbs.map((breadcrumb) => (
        <div key={breadcrumb.href} className="flex items-center space-x-2">
          <span className="text-gray-400">/</span>
          {breadcrumb.isLast ? (
            <span className="text-gray-600">{breadcrumb.label}</span>
          ) : (
            <Link 
              href={breadcrumb.href}
              className="text-blue-600 hover:text-blue-800"
            >
              {breadcrumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Tab Navigation</h3>
              <CodeBlock 
                language="tsx"
                code={`'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface Tab {
  href: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabNavigationProps {
  tabs: Tab[];
  basePath: string;
}

export default function TabNavigation({ tabs, basePath }: TabNavigationProps) {
  const pathname = usePathname();
  
  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8">
        {tabs.map((tab) => {
          const isActive = pathname === \`\${basePath}\${tab.href}\`;
          
          return (
            <Link
              key={tab.href}
              href={\`\${basePath}\${tab.href}\`}
              className={\`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm \${
                isActive
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }\`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

// Usage:
// <TabNavigation 
//   basePath="/dashboard"
//   tabs={[
//     { href: '/overview', label: 'Overview' },
//     { href: '/analytics', label: 'Analytics' },
//     { href: '/settings', label: 'Settings' },
//   ]}
// />`}
              />
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Navigation Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use Link component for internal navigation</li>
                <li>• Leverage automatic prefetching</li>
                <li>• Disable prefetch for heavy pages when needed</li>
                <li>• Use router.prefetch() for conditional prefetching</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">User Experience</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Provide visual feedback for active links</li>
                <li>• Use loading states for slow navigation</li>
                <li>• Implement breadcrumbs for deep navigation</li>
                <li>• Handle navigation errors gracefully</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Accessibility</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use semantic HTML for navigation</li>
                <li>• Provide proper ARIA labels</li>
                <li>• Ensure keyboard navigation works</li>
                <li>• Use focus management for SPAs</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">SEO</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use meaningful URLs and link text</li>
                <li>• Implement proper canonical URLs</li>
                <li>• Use structured navigation markup</li>
                <li>• Ensure all pages are crawlable</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}