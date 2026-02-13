import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function InstallationPage() {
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
            Installation & Project Setup
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Learn how to create and configure a new Next.js project with modern tooling and best practices.
          </p>
        </div>

        {/* Prerequisites */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-yellow-800 dark:text-yellow-200 mb-4">
            ⚠️ Prerequisites
          </h2>
          <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
            <li>• Node.js 18.17 or later</li>
            <li>• npm, yarn, or pnpm package manager</li>
            <li>• Basic knowledge of React and JavaScript/TypeScript</li>
            <li>• Code editor (VS Code recommended)</li>
          </ul>
        </div>

        {/* Create Next.js App */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            1. Creating a New Next.js Project
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Basic Installation
          </h3>
          <CodeBlock 
            language="bash"
            code={`# Create a new Next.js app
npx create-next-app@latest my-app

# Navigate to the project directory
cd my-app

# Start the development server
npm run dev`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">
            Advanced Setup with All Features
          </h3>
          <CodeBlock 
            language="bash"
            code={`# Create with TypeScript, Tailwind CSS, ESLint, and App Router
npx create-next-app@latest my-nextjs-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"`}
          />

          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Flag Explanations:</h4>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li><code>--typescript</code>: Enable TypeScript support</li>
              <li><code>--tailwind</code>: Include Tailwind CSS for styling</li>
              <li><code>--eslint</code>: Set up ESLint for code quality</li>
              <li><code>--app</code>: Use the new App Router (recommended)</li>
              <li><code>--src-dir</code>: Put code in src/ directory</li>
              <li><code>--import-alias</code>: Set up path aliases for imports</li>
            </ul>
          </div>
        </div>

        {/* Interactive Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            2. Interactive Setup Process
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            When you run <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">create-next-app</code> without flags, you'll see an interactive prompt:
          </p>
          <CodeBlock 
            language="bash"
            code={`✓ What is your project named? › my-nextjs-app
✓ Would you like to use TypeScript? › Yes
✓ Would you like to use ESLint? › Yes
✓ Would you like to use Tailwind CSS? › Yes
✓ Would you like to use \`src/\` directory? › Yes
✓ Would you like to use App Router? (recommended) › Yes
✓ Would you like to customize the default import alias (@/*)? › No`}
          />
        </div>

        {/* Package Managers */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            3. Package Manager Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">npm (Default)</h3>
              <CodeBlock 
                language="bash"
                code={`npx create-next-app@latest my-app
cd my-app
npm run dev`}
              />
            </div>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Yarn</h3>
              <CodeBlock 
                language="bash"
                code={`yarn create next-app my-app
cd my-app
yarn dev`}
              />
            </div>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">pnpm</h3>
              <CodeBlock 
                language="bash"
                code={`pnpm create next-app my-app
cd my-app
pnpm dev`}
              />
            </div>
          </div>
        </div>

        {/* Manual Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            4. Manual Setup (Advanced)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            For more control over your setup, you can install Next.js manually:
          </p>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Install Dependencies
          </h3>
          <CodeBlock 
            language="bash"
            code={`# Create project directory
mkdir my-nextjs-app
cd my-nextjs-app

# Initialize package.json
npm init -y

# Install Next.js, React, and React DOM
npm install next@latest react@latest react-dom@latest

# Install TypeScript dependencies (optional)
npm install -D typescript @types/react @types/node`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">
            Create package.json Scripts
          </h3>
          <CodeBlock 
            language="json"
            code={`{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">
            Create Basic File Structure
          </h3>
          <CodeBlock 
            language="bash"
            code={`# Create app directory (App Router)
mkdir app

# Create root layout
touch app/layout.tsx

# Create home page
touch app/page.tsx`}
          />
        </div>

        {/* Environment Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            5. Environment Configuration
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Environment Variables
          </h3>
          <CodeBlock 
            language="bash"
            code={`# Create .env.local file
touch .env.local`}
          />
          <CodeBlock 
            language="env"
            code={`# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
DATABASE_URL=your-database-url
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">
            TypeScript Configuration
          </h3>
          <CodeBlock 
            language="json"
            code={`// tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}`}
          />
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✅ Next Steps
          </h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
              <span className="text-gray-700 dark:text-gray-300">Explore the <Link href="/basics-setup/project-structure" className="text-blue-600 hover:underline">project structure</Link></span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <span className="text-gray-700 dark:text-gray-300">Learn about <Link href="/basics-setup/routing" className="text-blue-600 hover:underline">file-based routing</Link></span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <span className="text-gray-700 dark:text-gray-300">Set up <Link href="/basics-setup/styling" className="text-blue-600 hover:underline">styling solutions</Link></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}