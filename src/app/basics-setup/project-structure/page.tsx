import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function ProjectStructurePage() {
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
            📁 Project Structure
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Understand the app/, pages/, and public/ directories and their purposes in Next.js.
          </p>
        </div>

        {/* App Router Structure */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🏗️ App Router Structure (Next.js 13+)
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Typical Project Structure</h3>
              <CodeBlock 
                language="text"
                code={`my-nextjs-app/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx          # Root layout
│       ├── page.tsx            # Home page
│       ├── loading.tsx         # Global loading UI
│       ├── error.tsx           # Global error UI
│       ├── not-found.tsx       # 404 page
│       ├── about/
│       │   └── page.tsx        # /about route
│       ├── blog/
│       │   ├── page.tsx        # /blog route
│       │   ├── layout.tsx      # Blog layout
│       │   └── [slug]/
│       │       └── page.tsx    # /blog/[slug] route
│       └── api/
│           └── users/
│               └── route.ts    # API endpoint
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
├── components/
│   ├── ui/
│   └── shared/
├── lib/
│   ├── utils.ts
│   └── db.ts
├── styles/
├── package.json
├── next.config.js
└── tsconfig.json`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Key Directories Explained</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">app/ Directory</h4>
                  <ul className="text-sm text-blue-600 dark:text-blue-300 space-y-1">
                    <li>• Contains all routes and layouts</li>
                    <li>• File-based routing system</li>
                    <li>• Server Components by default</li>
                    <li>• Special files (layout, page, loading, error)</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">public/ Directory</h4>
                  <ul className="text-sm text-green-600 dark:text-green-300 space-y-1">
                    <li>• Static assets served from root</li>
                    <li>• Images, icons, fonts</li>
                    <li>• Accessible via / URL path</li>
                    <li>• No processing or optimization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Files */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📄 Special Files in App Router
          </h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">page.tsx</h3>
                <CodeBlock 
                  language="tsx"
                  code={`// app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Us</h1>
      <p>Welcome to our about page!</p>
    </div>
  );
}

// This creates the /about route`}
                />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">layout.tsx</h3>
                <CodeBlock 
                  language="tsx"
                  code={`// app/layout.tsx (Root Layout)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>Navigation</header>
        <main>{children}</main>
        <footer>Footer</footer>
      </body>
    </html>
  );
}`}
                />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">loading.tsx</h3>
                <CodeBlock 
                  language="tsx"
                  code={`// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
    </div>
  );
}

// Shows while page is loading`}
                />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">error.tsx</h3>
                <CodeBlock 
                  language="tsx"
                  code={`// app/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pages Router Comparison */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Pages Router vs App Router
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Pages Router (Legacy)</h3>
              <CodeBlock 
                language="text"
                code={`pages/
├── _app.tsx          # Custom App
├── _document.tsx     # Custom Document
├── index.tsx         # / route
├── about.tsx         # /about route
├── blog/
│   ├── index.tsx     # /blog route
│   └── [slug].tsx    # /blog/[slug] route
└── api/
    └── users.ts      # API endpoint`}
              />
              <div className="mt-4 space-y-2">
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded">
                  <p className="text-sm text-red-600 dark:text-red-300">
                    <strong>Limitations:</strong> Client-side by default, limited layout nesting, separate data fetching methods
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">App Router (Modern)</h3>
              <CodeBlock 
                language="text"
                code={`app/
├── layout.tsx        # Root Layout
├── page.tsx          # / route
├── loading.tsx       # Loading UI
├── error.tsx         # Error UI
├── about/
│   └── page.tsx      # /about route
├── blog/
│   ├── layout.tsx    # Blog Layout
│   ├── page.tsx      # /blog route
│   └── [slug]/
│       └── page.tsx  # /blog/[slug] route
└── api/
    └── users/
        └── route.ts  # API endpoint`}
              />
              <div className="mt-4 space-y-2">
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                  <p className="text-sm text-green-600 dark:text-green-300">
                    <strong>Benefits:</strong> Server Components, nested layouts, streaming, better performance, colocation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Organization Best Practices */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Organization Best Practices
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Recommended Folder Structure</h3>
              <CodeBlock 
                language="text"
                code={`src/
├── app/
│   ├── (auth)/           # Route groups
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── settings/
│   │   └── analytics/
│   └── api/
├── components/
│   ├── ui/               # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Modal.tsx
│   ├── forms/            # Form components
│   ├── layout/           # Layout components
│   └── features/         # Feature-specific components
├── lib/
│   ├── utils.ts          # Utility functions
│   ├── validations.ts    # Zod schemas
│   ├── db.ts             # Database connection
│   └── auth.ts           # Authentication logic
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
├── styles/               # Global styles
└── constants/            # App constants`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Colocation Strategy</h3>
              <CodeBlock 
                language="text"
                code={`app/dashboard/
├── layout.tsx
├── page.tsx
├── loading.tsx
├── error.tsx
├── components/           # Dashboard-specific components
│   ├── StatsCard.tsx
│   ├── Chart.tsx
│   └── UserTable.tsx
├── hooks/                # Dashboard-specific hooks
│   └── useStats.ts
├── utils/                # Dashboard-specific utilities
│   └── formatters.ts
├── analytics/
│   ├── page.tsx
│   └── components/
│       └── AnalyticsChart.tsx
└── settings/
    ├── page.tsx
    └── components/
        └── SettingsForm.tsx`}
              />
            </div>
          </div>
        </div>

        {/* Configuration Files */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Important Configuration Files
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Core Files</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• <strong>next.config.js:</strong> Next.js configuration</li>
                <li>• <strong>package.json:</strong> Dependencies and scripts</li>
                <li>• <strong>tsconfig.json:</strong> TypeScript configuration</li>
                <li>• <strong>tailwind.config.js:</strong> Tailwind CSS setup</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Development Files</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• <strong>.env.local:</strong> Environment variables</li>
                <li>• <strong>.gitignore:</strong> Git ignore patterns</li>
                <li>• <strong>eslint.config.js:</strong> ESLint rules</li>
                <li>• <strong>.prettierrc:</strong> Code formatting rules</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}