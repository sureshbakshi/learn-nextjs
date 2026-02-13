import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function LayoutsPage() {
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
            🏗️ Layouts & UI Structure
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Build shared UI structures using layout.js and custom wrapper components.
          </p>
        </div>

        {/* Root Layout */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🌳 Root Layout
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic Root Layout</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'My Next.js App',
  description: 'A modern web application built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white shadow-sm border-b">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold">My App</h1>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/about" className="text-gray-600 hover:text-gray-900">About</a>
                <a href="/contact" className="text-gray-600 hover:text-gray-900">Contact</a>
              </div>
            </div>
          </nav>
        </header>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-gray-50 border-t">
          <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-600">
              © 2024 My App. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Advanced Root Layout with Providers</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { AuthProvider } from '@/providers/AuthProvider';
import { Toaster } from '@/components/ui/Toaster';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'My Next.js App',
    template: '%s | My Next.js App',
  },
  description: 'A modern web application built with Next.js',
  keywords: ['Next.js', 'React', 'TypeScript'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navigation />
              
              <main className="flex-1">
                {children}
              </main>
              
              <Footer />
            </div>
            
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Nested Layouts */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🧩 Nested Layouts
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Dashboard Layout</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">File Structure</h4>
                  <CodeBlock 
                    language="text"
                    code={`app/
├── layout.tsx          # Root layout
├── page.tsx            # Home page
└── dashboard/
    ├── layout.tsx      # Dashboard layout
    ├── page.tsx        # Dashboard home
    ├── analytics/
    │   └── page.tsx    # Dashboard analytics
    ├── settings/
    │   └── page.tsx    # Dashboard settings
    └── profile/
        └── page.tsx    # Dashboard profile`}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Dashboard Layout</h4>
                  <CodeBlock 
                    language="tsx"
                    code={`// app/dashboard/layout.tsx
import { Suspense } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import DashboardHeader from '@/components/dashboard/Header';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <Sidebar />
      </div>
      
      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <DashboardHeader />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
          <div className="container mx-auto px-6 py-8">
            <Suspense fallback={<LoadingSpinner />}>
              {children}
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}`}
                  />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Blog Layout with Sidebar</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/blog/layout.tsx
import BlogSidebar from '@/components/blog/BlogSidebar';
import BlogHeader from '@/components/blog/BlogHeader';

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      <BlogHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Main content */}
          <div className="lg:col-span-8">
            <article className="prose prose-lg max-w-none">
              {children}
            </article>
          </div>
          
          {/* Sidebar */}
          <aside className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="sticky top-8">
              <BlogSidebar />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Template Files */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            📄 Template Files
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Layout vs Template</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Layout</h4>
                  <ul className="text-sm text-blue-600 dark:text-blue-300 space-y-1">
                    <li>• Preserves state across navigation</li>
                    <li>• Does not re-render</li>
                    <li>• Shared UI that persists</li>
                    <li>• Better for navigation, sidebars</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Template</h4>
                  <ul className="text-sm text-green-600 dark:text-green-300 space-y-1">
                    <li>• Creates new instance on navigation</li>
                    <li>• Re-renders on route change</li>
                    <li>• Fresh state for each page</li>
                    <li>• Better for animations, effects</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Template Example</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/dashboard/template.tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function DashboardTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // This runs on every navigation
    console.log('Dashboard page changed');
    
    // Track page views
    analytics.track('Page View', {
      path: window.location.pathname,
    });
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-full"
    >
      {children}
    </motion.div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Layout Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🎨 Common Layout Patterns
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Conditional Layouts</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/layout.tsx
import { headers } from 'next/headers';
import PublicLayout from '@/components/layouts/PublicLayout';
import AuthenticatedLayout from '@/components/layouts/AuthenticatedLayout';
import { getServerSession } from 'next-auth';

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  const headersList = headers();
  const pathname = headersList.get('x-pathname');
  
  // Use different layouts based on authentication
  if (session && pathname?.startsWith('/dashboard')) {
    return (
      <html lang="en">
        <body>
          <AuthenticatedLayout>{children}</AuthenticatedLayout>
        </body>
      </html>
    );
  }
  
  return (
    <html lang="en">
      <body>
        <PublicLayout>{children}</PublicLayout>
      </body>
    </html>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Multi-Column Layout</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/docs/layout.tsx
import TableOfContents from '@/components/docs/TableOfContents';
import DocsSidebar from '@/components/docs/DocsSidebar';
import DocsHeader from '@/components/docs/DocsHeader';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <DocsHeader />
      
      <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="hidden lg:block fixed z-20 inset-0 top-[3.8125rem] left-[max(0px,calc(50%-45rem))] right-auto w-[19.5rem] pb-10 px-8 overflow-y-auto">
          <DocsSidebar />
        </div>
        
        <div className="lg:pl-[19.5rem]">
          <div className="max-w-3xl mx-auto relative z-20 pt-10 xl:max-w-none">
            <main className="min-w-0 max-w-2xl flex-auto px-4 py-16 lg:max-w-none lg:pr-0 lg:pl-8 xl:px-16">
              <article>
                {children}
              </article>
            </main>
            
            <div className="hidden xl:block fixed z-20 top-[3.8125rem] bottom-0 right-[max(0px,calc(50%-45rem))] w-[19.5rem] py-10 px-8 overflow-y-auto">
              <TableOfContents />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Responsive Layout</h3>
              <CodeBlock 
                language="tsx"
                code={`// app/dashboard/layout.tsx
'use client';

import { useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import MobileSidebar from '@/components/dashboard/MobileSidebar';
import DesktopSidebar from '@/components/dashboard/DesktopSidebar';
import Header from '@/components/dashboard/Header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  
  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Mobile sidebar */}
      <MobileSidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
      />
      
      {/* Desktop sidebar */}
      {isDesktop && <DesktopSidebar />}
      
      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        <Header 
          setSidebarOpen={setSidebarOpen}
          showMenuButton={!isDesktop}
        />
        
        <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}`}
              />
            </div>
          </div>
        </div>

        {/* Layout Components */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🧩 Reusable Layout Components
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Container Component</h3>
              <CodeBlock 
                language="tsx"
                code={`// components/ui/Container.tsx
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | '7xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
  full: 'max-w-full',
};

const paddingClasses = {
  none: '',
  sm: 'px-4',
  md: 'px-4 sm:px-6 lg:px-8',
  lg: 'px-4 sm:px-6 lg:px-8 xl:px-12',
};

export default function Container({
  children,
  className,
  maxWidth = '7xl',
  padding = 'md',
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto',
        maxWidthClasses[maxWidth],
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

// Usage:
// <Container maxWidth="4xl" padding="lg">
//   <h1>Page Content</h1>
// </Container>`}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Page Wrapper Component</h3>
              <CodeBlock 
                language="tsx"
                code={`// components/layouts/PageWrapper.tsx
import { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

interface PageWrapperProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  showBreadcrumbs?: boolean;
  className?: string;
  containerProps?: {
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | '7xl' | 'full';
    padding?: 'none' | 'sm' | 'md' | 'lg';
  };
}

export default function PageWrapper({
  children,
  title,
  description,
  showBreadcrumbs = true,
  className,
  containerProps,
}: PageWrapperProps) {
  return (
    <div className={cn('min-h-screen py-8', className)}>
      <Container {...containerProps}>
        {showBreadcrumbs && <Breadcrumbs />}
        
        {(title || description) && (
          <div className="mb-8">
            {title && (
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {description}
              </p>
            )}
          </div>
        )}
        
        {children}
      </Container>
    </div>
  );
}

// Usage in pages:
// <PageWrapper 
//   title="Dashboard" 
//   description="Overview of your account"
//   containerProps={{ maxWidth: '6xl' }}
// >
//   <DashboardContent />
// </PageWrapper>`}
              />
            </div>
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Layout Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use layouts for persistent UI elements</li>
                <li>• Implement proper loading states</li>
                <li>• Lazy load heavy sidebar components</li>
                <li>• Optimize font loading in root layout</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">User Experience</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Maintain consistent navigation</li>
                <li>• Provide clear visual hierarchy</li>
                <li>• Use responsive design patterns</li>
                <li>• Implement proper error boundaries</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Accessibility</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use semantic HTML structure</li>
                <li>• Implement proper heading hierarchy</li>
                <li>• Provide skip navigation links</li>
                <li>• Ensure keyboard navigation works</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Maintainability</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Keep layouts simple and focused</li>
                <li>• Use composition over inheritance</li>
                <li>• Create reusable layout components</li>
                <li>• Document layout patterns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}