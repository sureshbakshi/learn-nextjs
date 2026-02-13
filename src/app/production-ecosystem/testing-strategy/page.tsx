import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function TestingStrategyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/production-ecosystem" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Production Ecosystem
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            🧪 Testing Strategy & Quality Assurance
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Implement comprehensive testing strategies with Jest, React Testing Library, and Playwright for robust Next.js applications.
          </p>
        </div>

        {/* Testing Pyramid */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔺 Testing Pyramid & Strategy
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-red-800 dark:text-red-300 mb-2">E2E Tests (Few)</h3>
              <p className="text-sm text-red-600 dark:text-red-400">Critical user journeys, full application flow</p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">Integration Tests (Some)</h3>
              <p className="text-sm text-yellow-600 dark:text-yellow-400">Component interactions, API integrations</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">Unit Tests (Many)</h3>
              <p className="text-sm text-green-600 dark:text-green-400">Individual functions, components, utilities</p>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Test Configuration</h3>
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
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/lib/(.*)$': '<rootDir>/src/lib/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/app/layout.tsx',
    '!src/app/globals.css',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.{test,spec}.{js,jsx,ts,tsx}',
  ],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
  transformIgnorePatterns: [
    '/node_modules/',
    '^.+\\.module\\.(css|sass|scss)$',
  ],
};

module.exports = createJestConfig(customJestConfig);`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Jest Setup</h3>
          <CodeBlock 
            language="javascript"
            code={`// jest.setup.js
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';
import { server } from './src/mocks/server';

// Polyfills for Node.js environment
Object.assign(global, { TextDecoder, TextEncoder });

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Setup MSW
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());`}
          />
        </div>

        {/* Unit Testing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚙️ Unit Testing with Jest & React Testing Library
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Component Testing</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/components/PostCard.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PostCard } from '@/components/PostCard';
import { useRouter } from 'next/navigation';

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

const mockPush = jest.fn();
(useRouter as jest.Mock).mockReturnValue({
  push: mockPush,
});

const mockPost = {
  id: '1',
  title: 'Test Post',
  excerpt: 'This is a test post excerpt',
  slug: 'test-post',
  author: {
    id: '1',
    name: 'John Doe',
    avatar: '/avatar.jpg',
  },
  category: {
    id: '1',
    name: 'Technology',
    slug: 'technology',
  },
  createdAt: new Date('2024-01-01'),
  views: 100,
  _count: {
    likes: 5,
    comments: 3,
  },
};

describe('PostCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders post information correctly', () => {
    render(<PostCard post={mockPost} />);
    
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.getByText('100 views')).toBeInTheDocument();
    expect(screen.getByText('5 likes')).toBeInTheDocument();
    expect(screen.getByText('3 comments')).toBeInTheDocument();
  });

  it('formats date correctly', () => {
    render(<PostCard post={mockPost} />);
    expect(screen.getByText(/Jan 1, 2024/)).toBeInTheDocument();
  });

  it('navigates to post page when clicked', () => {
    render(<PostCard post={mockPost} />);
    
    const postLink = screen.getByRole('link', { name: /test post/i });
    fireEvent.click(postLink);
    
    expect(mockPush).toHaveBeenCalledWith('/posts/test-post');
  });

  it('handles missing optional data gracefully', () => {
    const postWithoutCategory = {
      ...mockPost,
      category: null,
      author: {
        ...mockPost.author,
        avatar: null,
      },
    };
    
    render(<PostCard post={postWithoutCategory} />);
    
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.queryByText('Technology')).not.toBeInTheDocument();
    expect(screen.getByAltText('John Doe')).toHaveAttribute('src', '/default-avatar.png');
  });
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Hook Testing</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/hooks/useLocalStorage.test.ts
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useLocalStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns initial value when localStorage is empty', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    
    expect(result.current[0]).toBe('initial');
    expect(localStorageMock.getItem).toHaveBeenCalledWith('test-key');
  });

  it('returns stored value from localStorage', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify('stored-value'));
    
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    
    expect(result.current[0]).toBe('stored-value');
  });

  it('updates localStorage when value changes', () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    
    act(() => {
      result.current[1]('new-value');
    });
    
    expect(result.current[0]).toBe('new-value');
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'test-key',
      JSON.stringify('new-value')
    );
  });

  it('handles localStorage errors gracefully', () => {
    localStorageMock.getItem.mockImplementation(() => {
      throw new Error('localStorage error');
    });
    
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));
    
    expect(result.current[0]).toBe('initial');
  });
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Server Action Testing</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/actions/posts.test.ts
import { createPost } from '@/app/actions/posts';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Mock dependencies
jest.mock('@/lib/prisma', () => ({
  prisma: {
    post: {
      create: jest.fn(),
    },
  },
}));

jest.mock('next/cache', () => ({
  revalidatePath: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}));

const mockPrisma = prisma as jest.Mocked<typeof prisma>;
const mockRevalidatePath = revalidatePath as jest.Mock;
const mockRedirect = redirect as jest.Mock;

describe('createPost', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a post successfully', async () => {
    const mockPost = {
      id: '1',
      title: 'Test Post',
      content: 'Test content',
      slug: 'test-post',
      authorId: 'user-1',
      published: true,
    };

    mockPrisma.post.create.mockResolvedValue(mockPost);

    const formData = new FormData();
    formData.append('title', 'Test Post');
    formData.append('content', 'Test content');
    formData.append('authorId', 'user-1');

    await createPost(formData);

    expect(mockPrisma.post.create).toHaveBeenCalledWith({
      data: {
        title: 'Test Post',
        content: 'Test content',
        authorId: 'user-1',
        published: true,
      },
    });

    expect(mockRevalidatePath).toHaveBeenCalledWith('/posts');
    expect(mockRedirect).toHaveBeenCalledWith('/posts/1');
  });

  it('returns validation errors for invalid input', async () => {
    const formData = new FormData();
    formData.append('title', ''); // Empty title
    formData.append('content', 'Test content');
    formData.append('authorId', 'user-1');

    const result = await createPost(formData);

    expect(result).toEqual({
      errors: {
        title: ['Title is required'],
      },
    });

    expect(mockPrisma.post.create).not.toHaveBeenCalled();
  });

  it('handles database errors', async () => {
    mockPrisma.post.create.mockRejectedValue(new Error('Database error'));

    const formData = new FormData();
    formData.append('title', 'Test Post');
    formData.append('content', 'Test content');
    formData.append('authorId', 'user-1');

    const result = await createPost(formData);

    expect(result).toEqual({
      errors: {
        general: ['Failed to create post'],
      },
    });
  });
});`}
          />
        </div>

        {/* Integration Testing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🔗 Integration Testing with MSW
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">MSW Setup</h3>
          <CodeBlock 
            language="tsx"
            code={`// src/mocks/handlers.ts
import { http, HttpResponse } from 'msw';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const handlers = [
  // Posts API
  http.get(\`\${baseURL}/api/posts\`, () => {
    return HttpResponse.json({
      posts: [
        {
          id: '1',
          title: 'Test Post 1',
          excerpt: 'Test excerpt 1',
          slug: 'test-post-1',
          author: { name: 'John Doe' },
          createdAt: '2024-01-01T00:00:00Z',
        },
        {
          id: '2',
          title: 'Test Post 2',
          excerpt: 'Test excerpt 2',
          slug: 'test-post-2',
          author: { name: 'Jane Smith' },
          createdAt: '2024-01-02T00:00:00Z',
        },
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 2,
        totalPages: 1,
      },
    });
  }),

  http.get(\`\${baseURL}/api/posts/:id\`, ({ params }) => {
    const { id } = params;
    
    if (id === '1') {
      return HttpResponse.json({
        id: '1',
        title: 'Test Post 1',
        content: 'Full content of test post 1',
        slug: 'test-post-1',
        author: {
          id: '1',
          name: 'John Doe',
          avatar: '/avatar1.jpg',
        },
        category: {
          id: '1',
          name: 'Technology',
          slug: 'technology',
        },
        createdAt: '2024-01-01T00:00:00Z',
        views: 100,
        _count: {
          likes: 5,
          comments: 3,
        },
      });
    }
    
    return new HttpResponse(null, { status: 404 });
  }),

  http.post(\`\${baseURL}/api/posts\`, async ({ request }) => {
    const body = await request.json();
    
    return HttpResponse.json(
      {
        id: '3',
        ...body,
        slug: body.title.toLowerCase().replace(/\\s+/g, '-'),
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  }),

  // Error simulation
  http.get(\`\${baseURL}/api/posts/error\`, () => {
    return new HttpResponse(null, { status: 500 });
  }),
];

// src/mocks/server.ts
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Integration Test Example</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/integration/PostList.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { PostList } from '@/components/PostList';
import { server } from '@/mocks/server';
import { http, HttpResponse } from 'msw';

describe('PostList Integration', () => {
  it('fetches and displays posts', async () => {
    render(<PostList />);

    // Show loading state
    expect(screen.getByText('Loading posts...')).toBeInTheDocument();

    // Wait for posts to load
    await waitFor(() => {
      expect(screen.getByText('Test Post 1')).toBeInTheDocument();
      expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    });

    // Verify post details
    expect(screen.getByText('Test excerpt 1')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('handles API errors gracefully', async () => {
    // Override handler to return error
    server.use(
      http.get('/api/posts', () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    render(<PostList />);

    await waitFor(() => {
      expect(screen.getByText('Failed to load posts')).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  it('handles empty state', async () => {
    // Override handler to return empty array
    server.use(
      http.get('/api/posts', () => {
        return HttpResponse.json({
          posts: [],
          pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
        });
      })
    );

    render(<PostList />);

    await waitFor(() => {
      expect(screen.getByText('No posts found')).toBeInTheDocument();
    });
  });
});`}
          />
        </div>

        {/* E2E Testing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            🎭 End-to-End Testing with Playwright
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Playwright Configuration</h3>
          <CodeBlock 
            language="typescript"
            code={`// playwright.config.ts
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
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">E2E Test Examples</h3>
          <CodeBlock 
            language="typescript"
            code={`// tests/e2e/post-creation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Post Creation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Mock authentication
    await page.goto('/login');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should create a new post successfully', async ({ page }) => {
    // Navigate to create post page
    await page.goto('/posts/create');
    
    // Fill in the form
    await page.fill('[name="title"]', 'My E2E Test Post');
    await page.fill('[name="content"]', 'This is the content of my E2E test post.');
    await page.selectOption('[name="categoryId"]', 'technology');
    
    // Add tags
    await page.fill('[name="tags"]', 'nextjs, testing, e2e');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Verify redirect to the new post
    await expect(page).toHaveURL(/\/posts\/my-e2e-test-post/);
    
    // Verify post content is displayed
    await expect(page.locator('h1')).toContainText('My E2E Test Post');
    await expect(page.locator('[data-testid="post-content"]')).toContainText(
      'This is the content of my E2E test post.'
    );
    
    // Verify metadata
    await expect(page.locator('[data-testid="post-category"]')).toContainText('Technology');
    await expect(page.locator('[data-testid="post-tags"]')).toContainText('nextjs');
    await expect(page.locator('[data-testid="post-tags"]')).toContainText('testing');
    await expect(page.locator('[data-testid="post-tags"]')).toContainText('e2e');
  });

  test('should show validation errors for empty form', async ({ page }) => {
    await page.goto('/posts/create');
    
    // Submit empty form
    await page.click('button[type="submit"]');
    
    // Check for validation errors
    await expect(page.locator('[role="alert"]')).toContainText('Title is required');
    await expect(page.locator('[role="alert"]')).toContainText('Content is required');
    
    // Verify we stay on the same page
    await expect(page).toHaveURL('/posts/create');
  });

  test('should save as draft', async ({ page }) => {
    await page.goto('/posts/create');
    
    await page.fill('[name="title"]', 'Draft Post');
    await page.fill('[name="content"]', 'This is a draft post.');
    
    // Click save as draft
    await page.click('button[data-action="save-draft"]');
    
    // Verify redirect to drafts page
    await expect(page).toHaveURL('/posts/drafts');
    
    // Verify draft appears in list
    await expect(page.locator('[data-testid="draft-post"]')).toContainText('Draft Post');
  });
});`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">User Journey Tests</h3>
          <CodeBlock 
            language="typescript"
            code={`// tests/e2e/user-journey.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Complete User Journey', () => {
  test('user can sign up, create post, and interact with content', async ({ page }) => {
    // 1. Sign up
    await page.goto('/signup');
    await page.fill('[name="name"]', 'E2E Test User');
    await page.fill('[name="email"]', \`test-\${Date.now()}@example.com\`);
    await page.fill('[name="password"]', 'securepassword123');
    await page.click('button[type="submit"]');
    
    // Verify successful signup
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="welcome-message"]')).toContainText('Welcome, E2E Test User');
    
    // 2. Create a post
    await page.click('a[href="/posts/create"]');
    await page.fill('[name="title"]', 'My First Post');
    await page.fill('[name="content"]', 'This is my first post content.');
    await page.click('button[type="submit"]');
    
    // 3. View the post
    await expect(page).toHaveURL(/\/posts\/my-first-post/);
    await expect(page.locator('h1')).toContainText('My First Post');
    
    // 4. Like the post
    const likeButton = page.locator('[data-testid="like-button"]');
    await likeButton.click();
    await expect(likeButton).toContainText('1 like');
    
    // 5. Add a comment
    await page.fill('[name="comment"]', 'Great post!');
    await page.click('button[data-action="add-comment"]');
    await expect(page.locator('[data-testid="comment"]')).toContainText('Great post!');
    
    // 6. Edit the post
    await page.click('a[data-action="edit-post"]');
    await page.fill('[name="title"]', 'My Updated First Post');
    await page.click('button[type="submit"]');
    
    // Verify update
    await expect(page.locator('h1')).toContainText('My Updated First Post');
    
    // 7. View profile
    await page.click('[data-testid="user-menu"]');
    await page.click('a[href="/profile"]');
    
    // Verify profile shows the post
    await expect(page.locator('[data-testid="user-posts"]')).toContainText('My Updated First Post');
  });
});`}
          />
        </div>

        {/* Performance Testing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Performance & Accessibility Testing
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Lighthouse CI</h3>
          <CodeBlock 
            language="javascript"
            code={`// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/posts',
        'http://localhost:3000/posts/sample-post',
      ],
      startServerCommand: 'npm run start',
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        'first-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Accessibility Testing</h3>
          <CodeBlock 
            language="tsx"
            code={`// __tests__/accessibility/a11y.test.tsx
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { PostCard } from '@/components/PostCard';
import { Navigation } from '@/components/Navigation';

expect.extend(toHaveNoViolations);

const mockPost = {
  id: '1',
  title: 'Accessible Post',
  excerpt: 'This post is accessible',
  slug: 'accessible-post',
  author: { name: 'John Doe', avatar: '/avatar.jpg' },
  createdAt: new Date(),
  views: 100,
  _count: { likes: 5, comments: 3 },
};

describe('Accessibility Tests', () => {
  it('PostCard should be accessible', async () => {
    const { container } = render(<PostCard post={mockPost} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Navigation should be accessible', async () => {
    const { container } = render(<Navigation />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper heading hierarchy', () => {
    const { container } = render(
      <div>
        <h1>Main Title</h1>
        <h2>Section Title</h2>
        <h3>Subsection Title</h3>
      </div>
    );

    const h1 = container.querySelector('h1');
    const h2 = container.querySelector('h2');
    const h3 = container.querySelector('h3');

    expect(h1).toBeInTheDocument();
    expect(h2).toBeInTheDocument();
    expect(h3).toBeInTheDocument();
  });
});`}
          />
        </div>

        {/* Testing Best Practices */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ✨ Testing Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Test Structure</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Follow AAA pattern (Arrange, Act, Assert)</li>
                <li>• Use descriptive test names</li>
                <li>• Group related tests with describe blocks</li>
                <li>• Keep tests focused and isolated</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Test Data</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Use factories for test data generation</li>
                <li>• Mock external dependencies</li>
                <li>• Clean up after each test</li>
                <li>• Use realistic test data</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Coverage</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Aim for 80%+ code coverage</li>
                <li>• Focus on critical business logic</li>
                <li>• Test edge cases and error scenarios</li>
                <li>• Include integration tests for workflows</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Maintenance</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Keep tests up to date with code changes</li>
                <li>• Refactor tests when needed</li>
                <li>• Run tests in CI/CD pipeline</li>
                <li>• Monitor test performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}