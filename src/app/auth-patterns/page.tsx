import { Metadata } from 'next';
import LearningCard from '@/components/ui/LearningCard';
import CodeBlock from '@/components/ui/CodeBlock';

export const metadata: Metadata = {
  title: 'Auth Patterns - Next.js Advanced Learning',
  description: 'Learn authentication patterns in Next.js including server-side auth, JWT, and session management.',
};

export default function AuthPatternsPage() {
  const serverAuthCode = `// Server Component Authentication
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const cookieStore = cookies();
  const token = cookieStore.get('auth-token')?.value;
  
  if (!token) {
    redirect('/login');
  }
  
  // Verify token server-side
  const user = await verifyToken(token);
  if (!user) {
    redirect('/login');
  }
  
  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>This is a protected page.</p>
    </div>
  );
}`;

  const middlewareAuthCode = `// middleware.ts - Global Auth Protection
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJWT } from './lib/jwt';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const { pathname } = request.nextUrl;
  
  // Protected routes
  const protectedPaths = ['/dashboard', '/profile', '/admin'];
  const isProtectedPath = protectedPaths.some(path => 
    pathname.startsWith(path)
  );
  
  if (isProtectedPath) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    try {
      await verifyJWT(token);
    } catch (error) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  return NextResponse.next();
}`;

  const jwtCode = `// JWT Utilities
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;

export function signJWT(payload: any, expiresIn = '7d') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyJWT(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
}

// Server Action for Login
export async function loginAction(formData: FormData) {
  'use server';
  
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  // Validate credentials
  const user = await validateUser(email, password);
  if (!user) {
    return { error: 'Invalid credentials' };
  }
  
  // Create JWT token
  const token = signJWT({ userId: user.id, email: user.email });
  
  // Set HTTP-only cookie
  cookies().set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  });
  
  redirect('/dashboard');
}`;

  const sessionCode = `// Session Management with Database
import { cookies } from 'next/headers';
import { db } from './db';

export async function createSession(userId: string) {
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  
  await db.session.create({
    data: {
      id: sessionId,
      userId,
      expiresAt
    }
  });
  
  cookies().set('session-id', sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    expires: expiresAt
  });
  
  return sessionId;
}

export async function getSession() {
  const sessionId = cookies().get('session-id')?.value;
  if (!sessionId) return null;
  
  const session = await db.session.findUnique({
    where: { id: sessionId },
    include: { user: true }
  });
  
  if (!session || session.expiresAt < new Date()) {
    return null;
  }
  
  return session;
}`;

  const clientAuthCode = `// Client-side Auth Hook
'use client';
import { createContext, useContext, useEffect, useState } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    checkAuth();
  }, []);
  
  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const login = async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.ok) {
      await checkAuth();
    } else {
      throw new Error('Login failed');
    }
  };
  
  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Authentication Patterns</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Learn various authentication patterns in Next.js including server-side auth, JWT tokens, and session management.
        </p>
      </div>

      <div className="grid gap-8">
        <LearningCard
          title="Server-Side Authentication"
          description="Protect pages and API routes using server-side authentication checks."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Benefits:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Secure - credentials never exposed to client</li>
              <li>SEO friendly - content rendered server-side</li>
              <li>Fast initial page loads</li>
              <li>Works without JavaScript</li>
            </ul>
            <CodeBlock code={serverAuthCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Middleware Authentication"
          description="Global authentication protection using Next.js middleware."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Use Cases:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Protect multiple routes at once</li>
              <li>Role-based access control</li>
              <li>Redirect unauthenticated users</li>
              <li>Add auth headers to requests</li>
            </ul>
            <CodeBlock code={middlewareAuthCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="JWT Token Management"
          description="Implement JWT-based authentication with secure token handling."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Security Best Practices:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Use HTTP-only cookies for token storage</li>
              <li>Set secure and sameSite flags</li>
              <li>Implement token refresh mechanism</li>
              <li>Use strong JWT secrets</li>
            </ul>
            <CodeBlock code={jwtCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Database Sessions"
          description="Manage user sessions with database storage for enhanced security."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Advantages:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Server-side session invalidation</li>
              <li>Track active sessions</li>
              <li>Enhanced security</li>
              <li>Session analytics</li>
            </ul>
            <CodeBlock code={sessionCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Client-Side Auth Context"
          description="Manage authentication state on the client side with React Context."
        >
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Features:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Global auth state management</li>
              <li>Automatic auth checks</li>
              <li>Loading states</li>
              <li>Easy login/logout functions</li>
            </ul>
            <CodeBlock code={clientAuthCode} language="typescript" />
          </div>
        </LearningCard>

        <LearningCard
          title="Security Considerations"
          description="Important security practices for authentication in Next.js."
        >
          <div className="space-y-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">🔒 Security Checklist:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-700 dark:text-yellow-300">
                <li>Never store sensitive data in localStorage</li>
                <li>Use HTTPS in production</li>
                <li>Implement CSRF protection</li>
                <li>Validate tokens on every request</li>
                <li>Use secure cookie settings</li>
                <li>Implement rate limiting</li>
                <li>Hash passwords with bcrypt</li>
                <li>Use environment variables for secrets</li>
              </ul>
            </div>
          </div>
        </LearningCard>
      </div>
    </div>
  );
}