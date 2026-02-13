import Link from "next/link";
import LearningCard from "@/components/ui/LearningCard";
import CodeBlock from "@/components/ui/CodeBlock";

export default function ProductionEcosystemPage() {
  const productionTopics = [
    {
      title: "Database Integration (ORM)",
      description: "Move beyond simple APIs to using Prisma or Drizzle ORM for complex data relationships.",
      href: "/production-ecosystem/database-orm",
      concepts: ["Prisma ORM", "Drizzle ORM", "Database migrations", "Type safety"]
    },
    {
      title: "Testing Strategy",
      description: "Implement comprehensive testing with Jest for unit tests and Playwright for end-to-end flows.",
      href: "/production-ecosystem/testing-strategy",
      concepts: ["Jest", "React Testing Library", "Playwright", "Cypress"]
    },
    {
      title: "SEO & Metadata",
      description: "Master generateMetadata for dynamic Open Graph images and complex robots/sitemap logic.",
      href: "/production-ecosystem/seo-metadata",
      concepts: ["generateMetadata", "Open Graph", "Sitemaps", "Structured data"]
    },
    {
      title: "Error Handling & Monitoring",
      description: "Implement comprehensive error tracking, logging, and monitoring for production applications.",
      href: "/production-ecosystem/error-monitoring",
      concepts: ["Error boundaries", "Sentry", "Logging", "Alerting"]
    },
    {
      title: "CI/CD & Deployment",
      description: "Set up continuous integration and deployment pipelines for Next.js applications.",
      href: "/production-ecosystem/cicd-deployment",
      concepts: ["GitHub Actions", "Vercel deployment", "Docker", "AWS deployment"]
    },
    {
      title: "Security Best Practices",
      description: "Implement security headers, CSRF protection, and other security measures.",
      href: "/production-ecosystem/security",
      concepts: ["Security headers", "CSRF protection", "Rate limiting", "Input validation"]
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
            Production-Ready Ecosystem
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Build production-ready Next.js applications with comprehensive testing, monitoring, and deployment strategies.
          </p>
        </div>

        {/* Database Integration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            💾 Database Integration with Prisma
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Schema Definition</h3>
          <CodeBlock 
            language="prisma"
            code={`// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Database Service Layer</h3>
          <CodeBlock 
            language="tsx"
            code={`// lib/db.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// User service
export class UserService {
  static async createUser(data: { email: string; name?: string }) {
    return prisma.user.create({
      data,
      include: {
        posts: true,
      },
    });
  }

  static async getUserWithPosts(id: string) {
    return prisma.user.findUnique({
      where: { id },
      include: {
        posts: {
          where: { published: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  static async updateUser(id: string, data: { name?: string; email?: string }) {
    return prisma.user.update({
      where: { id },
      data,
    });
  }
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Server Action with Database</h3>
          <CodeBlock 
            language="tsx"
            code={`// app/actions/posts.ts
'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  authorId: z.string(),
});

export async function createPost(formData: FormData) {
  const validatedFields = createPostSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    authorId: formData.get('authorId'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const post = await prisma.post.create({
      data: {
        ...validatedFields.data,
        published: true,
      },
    });

    revalidatePath('/posts');
    redirect(\`/posts/\${post.id}\`);
  } catch (error) {
    return {
      errors: { general: ['Failed to create post'] },
    };
  }
}`}
          />
        </div>

        {/* Testing Strategy */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🧪 Testing Strategy
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Unit Testing with Jest</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/components/PostCard.test.tsx
import { render, screen } from '@testing-library/react';
import { PostCard } from '@/components/PostCard';

const mockPost = {
  id: '1',
  title: 'Test Post',
  content: 'This is a test post',
  author: { name: 'John Doe' },
  createdAt: new Date('2024-01-01'),
};

describe('PostCard', () => {
  it('renders post title and content', () => {
    render(<PostCard post={mockPost} />);
    
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('formats date correctly', () => {
    render(<PostCard post={mockPost} />);
    
    expect(screen.getByText(/Jan 1, 2024/)).toBeInTheDocument();
  });
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">E2E Testing with Playwright</h3>
          <CodeBlock 
            language="typescript"
            code={`// tests/e2e/post-creation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Post Creation', () => {
  test('should create a new post', async ({ page }) => {
    // Navigate to the create post page
    await page.goto('/posts/create');
    
    // Fill in the form
    await page.fill('[name="title"]', 'My New Post');
    await page.fill('[name="content"]', 'This is the content of my new post.');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Verify redirect to the new post
    await expect(page).toHaveURL(/\/posts\/[a-zA-Z0-9]+/);
    
    // Verify post content is displayed
    await expect(page.locator('h1')).toContainText('My New Post');
    await expect(page.locator('p')).toContainText('This is the content of my new post.');
  });

  test('should show validation errors for empty form', async ({ page }) => {
    await page.goto('/posts/create');
    
    // Submit empty form
    await page.click('button[type="submit"]');
    
    // Check for validation errors
    await expect(page.locator('[role="alert"]')).toContainText('Title is required');
  });
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Test Configuration</h3>
          <CodeBlock 
            language="javascript"
            code={`// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/app/layout.tsx',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};

module.exports = createJestConfig(customJestConfig);`}
          />
        </div>

        {/* SEO & Metadata */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔍 SEO & Dynamic Metadata
          </h2>
          
          <CodeBlock 
            language="tsx"
            code={`// app/posts/[id]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { author: true },
  });

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.content?.substring(0, 160) + '...',
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.content?.substring(0, 160) + '...',
      type: 'article',
      publishedTime: post.createdAt.toISOString(),
      authors: [post.author.name],
      images: [
        {
          url: \`/api/og?title=\${encodeURIComponent(post.title)}\`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.content?.substring(0, 160) + '...',
      images: [\`/api/og?title=\${encodeURIComponent(post.title)}\`],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { author: true },
  });

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="text-gray-600 dark:text-gray-400">
          By {post.author.name} on {post.createdAt.toLocaleDateString()}
        </div>
      </header>
      
      <div className="prose dark:prose-invert max-w-none">
        {post.content}
      </div>
    </article>
  );
}`}
          />
        </div>

        {/* Learning Topics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {productionTopics.map((topic, index) => (
            <LearningCard
              key={index}
              title={topic.title}
              description={topic.description}
              href={topic.href}
              concepts={topic.concepts}
            />
          ))}
        </div>

        {/* Production Checklist */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✅ Production Readiness Checklist
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>☑️ Core Web Vitals optimized</li>
                <li>☑️ Bundle size analyzed</li>
                <li>☑️ Images optimized</li>
                <li>☑️ Caching strategy implemented</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Security</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>☑️ Security headers configured</li>
                <li>☑️ Input validation implemented</li>
                <li>☑️ CSRF protection enabled</li>
                <li>☑️ Rate limiting configured</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Testing</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>☑️ Unit tests `{'>'} 80% coverage</li>
                <li>☑️ E2E tests for critical paths</li>
                <li>☑️ Performance tests</li>
                <li>☑️ Accessibility tests</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Monitoring</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>☑️ Error tracking setup</li>
                <li>☑️ Performance monitoring</li>
                <li>☑️ Logging configured</li>
                <li>☑️ Alerts configured</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}