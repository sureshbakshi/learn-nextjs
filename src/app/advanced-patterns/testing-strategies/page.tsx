'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

// Example: Unit Testing with Jest and React Testing Library
const unitTestExample = `// __tests__/components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '@/components/ui/Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies custom className', () => {
    render(<Button className="custom-class">Click me</Button>);
    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});`;

// Example: Integration Testing for Server Actions
const integrationTestExample = `// __tests__/actions/posts.test.ts
import { createPost, getPosts } from '@/app/actions';
import { prismaMock } from '@/lib/prisma-mock';

jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: prismaMock,
}));

describe('Post Actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a new post successfully', async () => {
    const mockPost = { id: 1, title: 'Test Post', content: 'Test Content' };
    prismaMock.post.create.mockResolvedValue(mockPost);

    const formData = new FormData();
    formData.append('title', 'Test Post');
    formData.append('content', 'Test Content');

    const result = await createPost(null, formData);
    
    expect(prismaMock.post.create).toHaveBeenCalledWith({
      data: {
        title: 'Test Post',
        content: 'Test Content',
      },
    });
    expect(result).toEqual({ success: true, post: mockPost });
  });

  it('handles validation errors', async () => {
    const formData = new FormData();
    formData.append('title', ''); // Invalid empty title
    formData.append('content', 'Test Content');

    const result = await createPost(null, formData);
    
    expect(result).toEqual({
      success: false,
      errors: { title: 'Title is required' },
    });
  });
});`;

// Example: E2E Testing with Playwright
const e2eTestExample = `// tests/e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('user can sign up and sign in', async ({ page }) => {
    // Navigate to sign up page
    await page.goto('/auth/signup');
    
    // Fill out sign up form
    await page.fill('[data-testid="email"]', 'test@example.com');
    await page.fill('[data-testid="password"]', 'password123');
    await page.fill('[data-testid="confirm-password"]', 'password123');
    
    // Submit form
    await page.click('[data-testid="signup-button"]');
    
    // Verify redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="welcome-message"]')).toBeVisible();
  });

  test('displays error for invalid credentials', async ({ page }) => {
    await page.goto('/auth/signin');
    
    await page.fill('[data-testid="email"]', 'invalid@example.com');
    await page.fill('[data-testid="password"]', 'wrongpassword');
    await page.click('[data-testid="signin-button"]');
    
    await expect(page.locator('[data-testid="error-message"]')).toContainText(
      'Invalid credentials'
    );
  });
});`;

// Example: API Route Testing
const apiTestExample = `// __tests__/api/posts.test.ts
import { createMocks } from 'node-mocks-http';
import handler from '@/app/api/posts/route';

describe('/api/posts', () => {
  it('returns posts for GET request', async () => {
    const { req, res } = createMocks({
      method: 'GET',
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(200);
    const data = JSON.parse(res._getData());
    expect(data).toHaveProperty('posts');
    expect(Array.isArray(data.posts)).toBe(true);
  });

  it('creates post for POST request', async () => {
    const { req, res } = createMocks({
      method: 'POST',
      body: {
        title: 'New Post',
        content: 'Post content',
      },
    });

    await handler(req, res);

    expect(res._getStatusCode()).toBe(201);
    const data = JSON.parse(res._getData());
    expect(data.post).toHaveProperty('id');
    expect(data.post.title).toBe('New Post');
  });
});`;

// Example: Testing Server Components
const serverComponentTestExample = `// __tests__/components/PostList.test.tsx
import { render, screen } from '@testing-library/react';
import PostList from '@/components/PostList';

// Mock the fetch function
global.fetch = jest.fn();

describe('PostList Server Component', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it('renders posts from server', async () => {
    const mockPosts = [
      { id: 1, title: 'Post 1', content: 'Content 1' },
      { id: 2, title: 'Post 2', content: 'Content 2' },
    ];

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ posts: mockPosts }),
    });

    // For server components, we need to test the rendered output
    const PostListComponent = await PostList();
    render(PostListComponent);

    expect(screen.getByText('Post 1')).toBeInTheDocument();
    expect(screen.getByText('Post 2')).toBeInTheDocument();
  });

  it('handles fetch errors gracefully', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

    const PostListComponent = await PostList();
    render(PostListComponent);

    expect(screen.getByText(/error loading posts/i)).toBeInTheDocument();
  });
});`;

// Example: Testing Middleware
const middlewareTestExample = `// __tests__/middleware.test.ts
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';

describe('Middleware', () => {
  it('redirects unauthenticated users to login', async () => {
    const request = new NextRequest('http://localhost:3000/dashboard', {
      headers: {
        cookie: '', // No auth token
      },
    });

    const response = await middleware(request);

    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('/auth/signin');
  });

  it('allows authenticated users to proceed', async () => {
    const request = new NextRequest('http://localhost:3000/dashboard', {
      headers: {
        cookie: 'auth-token=valid-token',
      },
    });

    const response = await middleware(request);

    expect(response.status).toBe(200);
  });

  it('adds security headers', async () => {
    const request = new NextRequest('http://localhost:3000/');
    const response = await middleware(request);

    expect(response.headers.get('x-frame-options')).toBe('DENY');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
  });
});`;

// Example: Testing Configuration
const jestConfigExample = `// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  moduleNameMapping: {
    // Handle module aliases
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/app/layout.tsx',
    '!src/app/globals.css',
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

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config
module.exports = createJestConfig(customJestConfig);`;

// Example: Playwright Configuration
const playwrightConfigExample = `// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile testing
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});`;

export default function TestingStrategiesPage() {
  const testingStrategies = [
    {
      title: "Unit Testing",
      description: "Test individual components and functions in isolation using Jest and React Testing Library.",
      href: "#unit-testing",
      concepts: ["Jest", "React Testing Library", "Component Testing", "Function Testing"]
    },
    {
      title: "Integration Testing",
      description: "Test how different parts of your application work together, including server actions and API routes.",
      href: "#integration-testing",
      concepts: ["Server Actions", "API Routes", "Database Mocking", "Form Testing"]
    },
    {
      title: "End-to-End Testing",
      description: "Test complete user workflows using Playwright for browser automation.",
      href: "#e2e-testing",
      concepts: ["Playwright", "User Workflows", "Browser Automation", "Visual Testing"]
    },
    {
      title: "Server Component Testing",
      description: "Special considerations for testing Next.js server components and their async nature.",
      href: "#server-component-testing",
      concepts: ["Server Components", "Async Testing", "Fetch Mocking", "SSR Testing"]
    },
    {
      title: "Middleware Testing",
      description: "Test Next.js middleware for authentication, redirects, and request/response modifications.",
      href: "#middleware-testing",
      concepts: ["Middleware", "Request Mocking", "Response Testing", "Security Testing"]
    },
    {
      title: "Performance Testing",
      description: "Test application performance, including Core Web Vitals and load testing.",
      href: "#performance-testing",
      concepts: ["Core Web Vitals", "Load Testing", "Performance Monitoring", "Lighthouse CI"]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Testing Strategies</h1>
        <p className="text-lg text-gray-600 mb-6">
          Comprehensive testing approaches for Next.js applications, covering unit tests, integration tests, 
          E2E testing, and specialized testing for server components and middleware.
        </p>
        <Link 
          href="/advanced-patterns" 
          className="text-blue-600 hover:text-blue-800 underline"
        >
          ← Back to Advanced Patterns
        </Link>
      </div>

      {/* Testing Strategies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {testingStrategies.map((strategy, index) => (
          <LearningCard
            key={index}
            title={strategy.title}
            description={strategy.description}
            href={strategy.href}
            concepts={strategy.concepts}
          />
        ))}
      </div>

      {/* Unit Testing Section */}
      <section id="unit-testing" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Unit Testing</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Component Testing with Jest & React Testing Library</h3>
          <p className="text-gray-600 mb-4">
            Test individual React components in isolation, focusing on their behavior, props, and user interactions.
          </p>
          <CodeBlock code={unitTestExample} language="typescript" />
        </div>
      </section>

      {/* Integration Testing Section */}
      <section id="integration-testing" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Integration Testing</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Testing Server Actions</h3>
          <p className="text-gray-600 mb-4">
            Test server actions and their integration with database operations, validation, and error handling.
          </p>
          <CodeBlock code={integrationTestExample} language="typescript" />
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">API Route Testing</h3>
          <p className="text-gray-600 mb-4">
            Test API routes using node-mocks-http to simulate HTTP requests and responses.
          </p>
          <CodeBlock code={apiTestExample} language="typescript" />
        </div>
      </section>

      {/* E2E Testing Section */}
      <section id="e2e-testing" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">End-to-End Testing</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Playwright E2E Tests</h3>
          <p className="text-gray-600 mb-4">
            Test complete user workflows across multiple pages, including authentication, form submissions, and navigation.
          </p>
          <CodeBlock code={e2eTestExample} language="typescript" />
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Playwright Configuration</h3>
          <p className="text-gray-600 mb-4">
            Configure Playwright for cross-browser testing, mobile testing, and CI/CD integration.
          </p>
          <CodeBlock code={playwrightConfigExample} language="typescript" />
        </div>
      </section>

      {/* Server Component Testing Section */}
      <section id="server-component-testing" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Server Component Testing</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Testing Async Server Components</h3>
          <p className="text-gray-600 mb-4">
            Special considerations for testing server components that fetch data and render on the server.
          </p>
          <CodeBlock code={serverComponentTestExample} language="typescript" />
        </div>
      </section>

      {/* Middleware Testing Section */}
      <section id="middleware-testing" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Middleware Testing</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Testing Next.js Middleware</h3>
          <p className="text-gray-600 mb-4">
            Test middleware functions for authentication, redirects, and request/response modifications.
          </p>
          <CodeBlock code={middlewareTestExample} language="typescript" />
        </div>
      </section>

      {/* Configuration Section */}
      <section id="configuration" className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Testing Configuration</h2>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Jest Configuration for Next.js</h3>
          <p className="text-gray-600 mb-4">
            Configure Jest with Next.js support, module mapping, and coverage thresholds.
          </p>
          <CodeBlock code={jestConfigExample} language="javascript" />
        </div>
      </section>

      {/* Testing Best Practices */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Testing Best Practices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-3">✅ Best Practices</h3>
            <ul className="space-y-2 text-green-700">
              <li>• Write tests before or alongside code (TDD/BDD)</li>
              <li>• Test behavior, not implementation details</li>
              <li>• Use data-testid attributes for reliable element selection</li>
              <li>• Mock external dependencies and APIs</li>
              <li>• Maintain high test coverage (80%+ recommended)</li>
              <li>• Use descriptive test names and organize with describe blocks</li>
              <li>• Test error scenarios and edge cases</li>
              <li>• Keep tests fast and independent</li>
            </ul>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-3">❌ Common Pitfalls</h3>
            <ul className="space-y-2 text-red-700">
              <li>• Testing implementation details instead of behavior</li>
              <li>• Not mocking external dependencies properly</li>
              <li>• Writing tests that are too slow or flaky</li>
              <li>• Ignoring accessibility in tests</li>
              <li>• Not testing error states and loading states</li>
              <li>• Coupling tests too tightly to component structure</li>
              <li>• Not testing server components properly</li>
              <li>• Forgetting to test middleware and API routes</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testing Tools Comparison */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Testing Tools Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left">Tool</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Purpose</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Pros</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Cons</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Jest</td>
                <td className="border border-gray-300 px-4 py-2">Unit & Integration Testing</td>
                <td className="border border-gray-300 px-4 py-2">Fast, great mocking, snapshot testing</td>
                <td className="border border-gray-300 px-4 py-2">Limited browser testing</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">React Testing Library</td>
                <td className="border border-gray-300 px-4 py-2">Component Testing</td>
                <td className="border border-gray-300 px-4 py-2">User-centric, accessibility focused</td>
                <td className="border border-gray-300 px-4 py-2">Learning curve for complex interactions</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Playwright</td>
                <td className="border border-gray-300 px-4 py-2">E2E Testing</td>
                <td className="border border-gray-300 px-4 py-2">Cross-browser, mobile support, fast</td>
                <td className="border border-gray-300 px-4 py-2">Slower than unit tests, more complex setup</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Cypress</td>
                <td className="border border-gray-300 px-4 py-2">E2E Testing</td>
                <td className="border border-gray-300 px-4 py-2">Great DX, time travel debugging</td>
                <td className="border border-gray-300 px-4 py-2">Limited cross-browser support</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">Storybook</td>
                <td className="border border-gray-300 px-4 py-2">Component Development & Testing</td>
                <td className="border border-gray-300 px-4 py-2">Visual testing, component isolation</td>
                <td className="border border-gray-300 px-4 py-2">Additional build step, complexity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}