import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function BasicsSetupPage() {
  const setupSteps = [
    {
      title: "Installation & Project Setup",
      description: "Learn how to create a new Next.js project with the latest features and best practices.",
      href: "/basics-setup/installation",
      concepts: ["npx create-next-app", "TypeScript setup", "ESLint configuration", "Tailwind CSS"]
    },
    {
      title: "Project Structure",
      description: "Understand the app/, pages/, and public/ directories and their purposes.",
      href: "/basics-setup/project-structure",
      concepts: ["app/ directory", "pages/ directory", "public/ assets", "src/ organization"]
    },
    {
      title: "File-based Routing",
      description: "Master Next.js routing by creating routes through file and folder structure.",
      href: "/basics-setup/routing",
      concepts: ["page.tsx", "layout.tsx", "Dynamic routes", "Route groups"]
    },
    {
      title: "Navigation & Links",
      description: "Implement client-side navigation using Link component and useRouter hook.",
      href: "/basics-setup/navigation",
      concepts: ["<Link> component", "useRouter hook", "Programmatic navigation", "Route transitions"]
    },
    {
      title: "Layouts & UI Structure",
      description: "Build shared UI structures using layout.js and custom wrapper components.",
      href: "/basics-setup/layouts",
      concepts: ["Root layout", "Nested layouts", "Template files", "Persistent UI"]
    },
    {
      title: "Styling Solutions",
      description: "Implement different styling approaches including Tailwind CSS, CSS Modules, and Global CSS.",
      href: "/basics-setup/styling",
      concepts: ["Tailwind CSS", "CSS Modules", "Global CSS", "CSS-in-JS"]
    },
    {
      title: "Asset Optimization",
      description: "Master the Image component for automatic resizing, lazy loading, and performance optimization.",
      href: "/basics-setup/assets",
      concepts: ["next/image", "Lazy loading", "Image optimization", "Static assets"]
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
            Beginner: Basics & Setup
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Start your Next.js journey with fundamental concepts, project setup, and essential patterns.
          </p>
        </div>

        {/* Quick Setup Example */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Quick Start: Create Your First Next.js App
          </h2>
          <CodeBlock 
            language="bash"
            code={`# Create a new Next.js app with TypeScript and Tailwind
npx create-next-app@latest my-nextjs-app --typescript --tailwind --eslint --app

# Navigate to your project
cd my-nextjs-app

# Start the development server
npm run dev`}
          />
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
            This creates a new Next.js 14+ project with App Router, TypeScript, Tailwind CSS, and ESLint configured.
          </p>
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {setupSteps.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Key Concepts Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📚 Key Concepts You'll Learn
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Project Structure</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• App Router vs Pages Router</li>
                <li>• File-based routing system</li>
                <li>• Layout and template patterns</li>
                <li>• Static asset management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Development Setup</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• TypeScript configuration</li>
                <li>• ESLint and Prettier setup</li>
                <li>• Tailwind CSS integration</li>
                <li>• Development workflow</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}