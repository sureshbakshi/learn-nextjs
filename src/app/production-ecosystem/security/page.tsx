'use client';

import Link from 'next/link';
import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

export default function SecurityPage() {
  const [activeTab, setActiveTab] = useState('securityHeaders');

  const securityHeadersExample = `// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: \`
              default-src 'self';
              script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live;
              style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
              img-src 'self' blob: data: https:;
              font-src 'self' https://fonts.gstatic.com;
              object-src 'none';
              base-uri 'self';
              form-action 'self';
              frame-ancestors 'none';
              upgrade-insecure-requests;
            \`.replace(/\s{2,}/g, ' ').trim()
          }
        ],
      },
    ];
  },
};

export default nextConfig;

// middleware.ts - Enhanced security middleware
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Rate limiting store (in production, use Redis or external service)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function rateLimit(ip: string, limit = 100, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }
  
  if (record.count >= limit) {
    return true;
  }
  
  record.count++;
  return false;
}

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  // Get client IP
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
  
  // Rate limiting
  if (rateLimit(ip)) {
    return new NextResponse('Too Many Requests', {
      status: 429,
      headers: {
        'Retry-After': '900', // 15 minutes
      },
    });
  }
  
  // Security headers (additional to next.config.ts)
  response.headers.set('X-Request-ID', crypto.randomUUID());
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
  
  // CSRF protection for state-changing operations
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)) {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    
    if (!origin || !host || !origin.includes(host)) {
      return new NextResponse('Forbidden', { status: 403 });
    }
  }
  
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};`;

  const csrfProtectionExample = `// lib/csrf.ts
import { cookies } from 'next/headers';
import crypto from 'crypto';

const CSRF_SECRET = process.env.CSRF_SECRET || 'your-csrf-secret';
const CSRF_TOKEN_LENGTH = 32;

export class CSRFProtection {
  static generateToken(): string {
    return crypto.randomBytes(CSRF_TOKEN_LENGTH).toString('hex');
  }
  
  static createTokenHash(token: string): string {
    return crypto
      .createHmac('sha256', CSRF_SECRET)
      .update(token)
      .digest('hex');
  }
  
  static verifyToken(token: string, hash: string): boolean {
    const expectedHash = this.createTokenHash(token);
    return crypto.timingSafeEqual(
      Buffer.from(expectedHash, 'hex'),
      Buffer.from(hash, 'hex')
    );
  }
  
  static setCSRFCookie(token: string) {
    const hash = this.createTokenHash(token);
    cookies().set('csrf-token', hash, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 24 hours
    });
  }
  
  static getCSRFToken(): string | null {
    return cookies().get('csrf-token')?.value || null;
  }
}

// components/CSRFToken.tsx
'use client';

import { useEffect, useState } from 'react';

interface CSRFTokenProps {
  onTokenGenerated?: (token: string) => void;
}

export function CSRFToken({ onTokenGenerated }: CSRFTokenProps) {
  const [token, setToken] = useState<string>('');
  
  useEffect(() => {
    // Generate CSRF token on client side
    const generateToken = async () => {
      try {
        const response = await fetch('/api/csrf-token', {
          method: 'POST',
        });
        const data = await response.json();
        setToken(data.token);
        onTokenGenerated?.(data.token);
      } catch (error) {
        console.error('Failed to generate CSRF token:', error);
      }
    };
    
    generateToken();
  }, [onTokenGenerated]);
  
  return <input type="hidden" name="csrf-token" value={token} />;
}

// app/api/csrf-token/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { CSRFProtection } from '@/lib/csrf';

export async function POST(request: NextRequest) {
  try {
    const token = CSRFProtection.generateToken();
    CSRFProtection.setCSRFCookie(token);
    
    return NextResponse.json({ token });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate CSRF token' },
      { status: 500 }
    );
  }
}

// Server Action with CSRF protection
'use server';

import { CSRFProtection } from '@/lib/csrf';
import { redirect } from 'next/navigation';

export async function secureAction(formData: FormData) {
  const token = formData.get('csrf-token') as string;
  const storedHash = CSRFProtection.getCSRFToken();
  
  if (!token || !storedHash || !CSRFProtection.verifyToken(token, storedHash)) {
    throw new Error('Invalid CSRF token');
  }
  
  // Process the secure action
  // ...
  
  redirect('/success');
}`;

  const inputValidationExample = `// lib/validation.ts
import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';

// Common validation schemas
export const emailSchema = z.string().email('Invalid email address');
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
    'Password must contain uppercase, lowercase, number and special character');

export const userRegistrationSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  content: z.string().min(1, 'Content is required').max(10000),
  tags: z.array(z.string()).max(10, 'Maximum 10 tags allowed'),
  published: z.boolean().default(false),
});

// SQL Injection prevention
export class SQLSafeQuery {
  static sanitizeString(input: string): string {
    return input.replace(/[';"\\]/g, '');
  }
  
  static validateId(id: string): boolean {
    return /^[a-zA-Z0-9_-]+$/.test(id) && id.length <= 50;
  }
  
  static sanitizeSearchTerm(term: string): string {
    return term
      .replace(/[%_\\]/g, '\\$&') // Escape SQL wildcards
      .replace(/[';"]/g, '') // Remove quotes
      .trim()
      .substring(0, 100); // Limit length
  }
}

// XSS Prevention
export class XSSProtection {
  static sanitizeHTML(dirty: string): string {
    return DOMPurify.sanitize(dirty, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
      ALLOWED_ATTR: ['href'],
      ALLOW_DATA_ATTR: false,
    });
  }
  
  static sanitizeText(input: string): string {
    return input
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }
  
  static validateURL(url: string): boolean {
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  }
}

// File upload validation
export class FileValidation {
  private static readonly ALLOWED_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
  ];
  
  private static readonly MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  
  static validateFile(file: File): { valid: boolean; error?: string } {
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return { valid: false, error: 'File type not allowed' };
    }
    
    if (file.size > this.MAX_FILE_SIZE) {
      return { valid: false, error: 'File size too large' };
    }
    
    // Check for malicious file names
    if (!/^[a-zA-Z0-9._-]+$/.test(file.name)) {
      return { valid: false, error: 'Invalid file name' };
    }
    
    return { valid: true };
  }
  
  static generateSafeFileName(originalName: string): string {
    const extension = originalName.split('.').pop();
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    return \`\${timestamp}_\${random}.\${extension}\`;
  }
}`;

  const authenticationExample = `// lib/auth.ts
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_SECRET!;

interface User {
  id: string;
  email: string;
  role: string;
}

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }
  
  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
  
  static generateTokens(user: User) {
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    const refreshToken = jwt.sign(
      { userId: user.id },
      REFRESH_SECRET,
      { expiresIn: '7d' }
    );
    
    return { accessToken, refreshToken };
  }
  
  static verifyAccessToken(token: string): TokenPayload | null {
    try {
      return jwt.verify(token, JWT_SECRET) as TokenPayload;
    } catch {
      return null;
    }
  }
  
  static verifyRefreshToken(token: string): { userId: string } | null {
    try {
      return jwt.verify(token, REFRESH_SECRET) as { userId: string };
    } catch {
      return null;
    }
  }
  
  static setAuthCookies(accessToken: string, refreshToken: string) {
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict' as const,
    };
    
    cookies().set('access-token', accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60, // 15 minutes
    });
    
    cookies().set('refresh-token', refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });
  }
  
  static clearAuthCookies() {
    cookies().delete('access-token');
    cookies().delete('refresh-token');
  }
  
  static getAuthTokens() {
    const accessToken = cookies().get('access-token')?.value;
    const refreshToken = cookies().get('refresh-token')?.value;
    return { accessToken, refreshToken };
  }
}

// Authentication middleware
export function withAuth(handler: (req: NextRequest, user: TokenPayload) => Promise<Response>) {
  return async (req: NextRequest) => {
    const { accessToken } = AuthService.getAuthTokens();
    
    if (!accessToken) {
      return new Response('Unauthorized', { status: 401 });
    }
    
    const user = AuthService.verifyAccessToken(accessToken);
    if (!user) {
      return new Response('Invalid token', { status: 401 });
    }
    
    return handler(req, user);
  };
}

// Role-based access control
export function withRole(roles: string[]) {
  return function(handler: (req: NextRequest, user: TokenPayload) => Promise<Response>) {
    return withAuth(async (req: NextRequest, user: TokenPayload) => {
      if (!roles.includes(user.role)) {
        return new Response('Forbidden', { status: 403 });
      }
      
      return handler(req, user);
    });
  };
}

// Usage in API routes
// app/api/admin/users/route.ts
export const GET = withRole(['admin'])(async (req, user) => {
  // Admin-only endpoint
  return new Response('Admin data');
});`;

  const dataProtectionExample = `// lib/encryption.ts
import crypto from 'crypto';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY!; // 32 bytes key
const ALGORITHM = 'aes-256-gcm';

export class DataEncryption {
  static encrypt(text: string): { encrypted: string; iv: string; tag: string } {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipher(ALGORITHM, ENCRYPTION_KEY);
    cipher.setAAD(Buffer.from('additional-data'));
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const tag = cipher.getAuthTag();
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      tag: tag.toString('hex'),
    };
  }
  
  static decrypt(encryptedData: { encrypted: string; iv: string; tag: string }): string {
    const decipher = crypto.createDecipher(ALGORITHM, ENCRYPTION_KEY);
    decipher.setAAD(Buffer.from('additional-data'));
    decipher.setAuthTag(Buffer.from(encryptedData.tag, 'hex'));
    
    let decrypted = decipher.update(encryptedData.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
  
  static hashSensitiveData(data: string): string {
    return crypto.createHash('sha256').update(data + process.env.SALT!).digest('hex');
  }
}

// PII Data handling
export class PIIProtection {
  private static readonly PII_PATTERNS = {
    email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    phone: /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
    ssn: /\b\d{3}-\d{2}-\d{4}\b/g,
    creditCard: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
  };
  
  static maskPII(text: string): string {
    let masked = text;
    
    // Mask email addresses
    masked = masked.replace(this.PII_PATTERNS.email, (match) => {
      const [local, domain] = match.split('@');
      return \`\${local[0]}***@\${domain}\`;
    });
    
    // Mask phone numbers
    masked = masked.replace(this.PII_PATTERNS.phone, '***-***-****');
    
    // Mask SSN
    masked = masked.replace(this.PII_PATTERNS.ssn, '***-**-****');
    
    // Mask credit cards
    masked = masked.replace(this.PII_PATTERNS.creditCard, '**** **** **** ****');
    
    return masked;
  }
  
  static detectPII(text: string): string[] {
    const detected: string[] = [];
    
    Object.entries(this.PII_PATTERNS).forEach(([type, pattern]) => {
      if (pattern.test(text)) {
        detected.push(type);
      }
    });
    
    return detected;
  }
  
  static sanitizeForLogging(data: any): any {
    if (typeof data === 'string') {
      return this.maskPII(data);
    }
    
    if (Array.isArray(data)) {
      return data.map(item => this.sanitizeForLogging(item));
    }
    
    if (typeof data === 'object' && data !== null) {
      const sanitized: any = {};
      Object.keys(data).forEach(key => {
        // Skip sensitive fields entirely
        if (['password', 'token', 'secret', 'key'].some(sensitive => 
          key.toLowerCase().includes(sensitive))) {
          sanitized[key] = '[REDACTED]';
        } else {
          sanitized[key] = this.sanitizeForLogging(data[key]);
        }
      });
      return sanitized;
    }
    
    return data;
  }
}

// GDPR Compliance utilities
export class GDPRCompliance {
  static async deleteUserData(userId: string) {
    // Implementation depends on your data storage
    // This is a template for GDPR "right to be forgotten"
    
    try {
      // Delete from primary database
      await prisma.user.delete({ where: { id: userId } });
      
      // Delete from analytics
      // await analytics.deleteUser(userId);
      
      // Delete from file storage
      // await deleteUserFiles(userId);
      
      // Delete from cache
      // await redis.del(\`user:\${userId}\`);
      
      console.log(\`User data deleted for user: \${userId}\`);
    } catch (error) {
      console.error('Failed to delete user data:', error);
      throw new Error('Data deletion failed');
    }
  }
  
  static async exportUserData(userId: string) {
    // Export all user data for GDPR "right to data portability"
    const userData = {
      profile: await prisma.user.findUnique({ where: { id: userId } }),
      posts: await prisma.post.findMany({ where: { authorId: userId } }),
      // Add other data sources
    };
    
    return userData;
  }
  
  static generateConsentRecord(userId: string, consents: Record<string, boolean>) {
    return {
      userId,
      consents,
      timestamp: new Date().toISOString(),
      ipAddress: '[ANONYMIZED]', // Don't store actual IP for privacy
    };
  }
}`;

  const securityTestingExample = `// __tests__/security/auth.test.ts
import { AuthService } from '@/lib/auth';
import { CSRFProtection } from '@/lib/csrf';
import { XSSProtection, SQLSafeQuery } from '@/lib/validation';

describe('Security Tests', () => {
  describe('Authentication', () => {
    it('should hash passwords securely', async () => {
      const password = 'TestPassword123!';
      const hash = await AuthService.hashPassword(password);
      
      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(50);
      expect(await AuthService.verifyPassword(password, hash)).toBe(true);
      expect(await AuthService.verifyPassword('wrong', hash)).toBe(false);
    });
    
    it('should generate and verify JWT tokens', () => {
      const user = { id: '1', email: 'test@example.com', role: 'user' };
      const { accessToken } = AuthService.generateTokens(user);
      
      const decoded = AuthService.verifyAccessToken(accessToken);
      expect(decoded?.userId).toBe(user.id);
      expect(decoded?.email).toBe(user.email);
    });
    
    it('should reject invalid tokens', () => {
      const invalidToken = 'invalid.token.here';
      const decoded = AuthService.verifyAccessToken(invalidToken);
      expect(decoded).toBeNull();
    });
  });
  
  describe('CSRF Protection', () => {
    it('should generate and verify CSRF tokens', () => {
      const token = CSRFProtection.generateToken();
      const hash = CSRFProtection.createTokenHash(token);
      
      expect(CSRFProtection.verifyToken(token, hash)).toBe(true);
      expect(CSRFProtection.verifyToken('wrong', hash)).toBe(false);
    });
  });
  
  describe('XSS Protection', () => {
    it('should sanitize HTML content', () => {
      const maliciousHTML = '<script>alert("xss")</script><p>Safe content</p>';
      const sanitized = XSSProtection.sanitizeHTML(maliciousHTML);
      
      expect(sanitized).not.toContain('<script>');
      expect(sanitized).toContain('<p>Safe content</p>');
    });
    
    it('should escape text content', () => {
      const maliciousText = '<script>alert("xss")</script>';
      const escaped = XSSProtection.sanitizeText(maliciousText);
      
      expect(escaped).toBe('<script>alert("xss")<&#x2F;script>');
    });
    
    it('should validate URLs', () => {
      expect(XSSProtection.validateURL('https://example.com')).toBe(true);
      expect(XSSProtection.validateURL('http://example.com')).toBe(true);
      expect(XSSProtection.validateURL('javascript:alert(1)')).toBe(false);
      expect(XSSProtection.validateURL('data:text/html,<script>alert(1)</script>')).toBe(false);
    });
  });
  
  describe('SQL Injection Protection', () => {
    it('should sanitize strings', () => {
      const maliciousInput = "'; DROP TABLE users; --";
      const sanitized = SQLSafeQuery.sanitizeString(maliciousInput);
      
      expect(sanitized).not.toContain("'");
      expect(sanitized).not.toContain('"');
      expect(sanitized).not.toContain('\\');
    });
    
    it('should validate IDs', () => {
      expect(SQLSafeQuery.validateId('user123')).toBe(true);
      expect(SQLSafeQuery.validateId('user-123_test')).toBe(true);
      expect(SQLSafeQuery.validateId("user'; DROP TABLE users; --")).toBe(false);
    });
    
    it('should sanitize search terms', () => {
      const maliciousSearch = "test'; DROP TABLE users; --";
      const sanitized = SQLSafeQuery.sanitizeSearchTerm(maliciousSearch);
      
      expect(sanitized).not.toContain("'");
      expect(sanitized).not.toContain(';');
    });
  });
});

// __tests__/security/api.test.ts
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';

describe('Security Middleware', () => {
  it('should add security headers', async () => {
    const request = new NextRequest('https://example.com/test');
    const response = await middleware(request);
    
    expect(response.headers.get('X-Request-ID')).toBeTruthy();
  });
  
  it('should implement CSRF protection', async () => {
    const request = new NextRequest('https://example.com/api/test', {
      method: 'POST',
      headers: {
        'origin': 'https://malicious.com',
        'host': 'example.com',
      },
    });
    
    const response = await middleware(request);
    expect(response.status).toBe(403);
  });
});

// Security audit script
// scripts/security-audit.js
const { execSync } = require('child_process');

const securityChecks = [
  {
    name: 'npm audit',
    command: 'npm audit --audit-level=high',
    description: 'Check for known vulnerabilities in dependencies',
  },
  {
    name: 'Snyk test',
    command: 'npx snyk test',
    description: 'Advanced security scanning with Snyk',
  },
  {
    name: 'ESLint security rules',
    command: 'npx eslint . --ext .ts,.tsx --config .eslintrc.security.js',
    description: 'Static analysis for security issues',
  },
];

console.log('🔒 Running security audit...\n');

securityChecks.forEach(({ name, command, description }) => {
  console.log(\`🔍 \${name}: \${description}\`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log('✅ Passed\n');
  } catch (error) {
    console.log('❌ Failed\n');
    process.exit(1);
  }
});`;

  const tabs = [
    { id: 'securityHeaders', label: 'Security Headers', content: securityHeadersExample },
    { id: 'csrfProtection', label: 'CSRF Protection', content: csrfProtectionExample },
    { id: 'inputValidation', label: 'Input Validation', content: inputValidationExample },
    { id: 'authentication', label: 'Authentication', content: authenticationExample },
    { id: 'dataProtection', label: 'Data Protection', content: dataProtectionExample },
    { id: 'securityTesting', label: 'Security Testing', content: securityTestingExample },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <Link 
          href="/production-ecosystem" 
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Production Ecosystem
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Security Best Practices
        </h1>
        <p className="text-xl text-gray-600">
          Implement comprehensive security measures for production Next.js applications
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <LearningCard
          title="Security Headers"
          description="Configure essential security headers and middleware protection"
          concepts={['CSP', 'HSTS', 'X-Frame-Options', 'Rate Limiting']}
        />
        <LearningCard
          title="CSRF Protection"
          description="Implement Cross-Site Request Forgery protection mechanisms"
          concepts={['CSRF Tokens', 'SameSite Cookies', 'Origin Validation', 'Server Actions']}
        />
        <LearningCard
          title="Input Validation"
          description="Validate and sanitize all user inputs to prevent attacks"
          concepts={['Zod Validation', 'XSS Prevention', 'SQL Injection', 'File Upload Security']}
        />
        <LearningCard
          title="Authentication"
          description="Secure authentication with JWT tokens and proper session management"
          concepts={['JWT Tokens', 'Password Hashing', 'Role-based Access', 'Secure Cookies']}
        />
        <LearningCard
          title="Data Protection"
          description="Encrypt sensitive data and ensure GDPR compliance"
          concepts={['Data Encryption', 'PII Protection', 'GDPR Compliance', 'Data Anonymization']}
        />
        <LearningCard
          title="Security Testing"
          description="Automated security testing and vulnerability scanning"
          concepts={['Security Tests', 'Vulnerability Scanning', 'Penetration Testing', 'Security Audits']}
        />
      </div>

      {/* Interactive Tabs */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          <CodeBlock 
            code={tabs.find(tab => tab.id === activeTab)?.content || ''}
            language="typescript"
          />
        </div>
      </div>

      {/* Security Checklist */}
      <div className="mt-12 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Security Checklist</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Headers & Middleware</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Configure Content Security Policy (CSP)</li>
              <li>• Enable HTTP Strict Transport Security (HSTS)</li>
              <li>• Set X-Frame-Options to prevent clickjacking</li>
              <li>• Implement rate limiting</li>
              <li>• Add request ID tracking</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Input Validation</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Validate all user inputs with schemas</li>
              <li>• Sanitize HTML content</li>
              <li>• Prevent SQL injection attacks</li>
              <li>• Secure file upload handling</li>
              <li>• Validate URLs and redirects</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Authentication</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use strong password policies</li>
              <li>• Implement secure session management</li>
              <li>• Set up role-based access control</li>
              <li>• Use HTTP-only secure cookies</li>
              <li>• Implement token refresh mechanisms</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Data Protection</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Encrypt sensitive data at rest</li>
              <li>• Mask PII in logs and responses</li>
              <li>• Implement GDPR compliance</li>
              <li>• Secure environment variables</li>
              <li>• Regular security audits</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Common Vulnerabilities */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-800 mb-4">Common Security Vulnerabilities</h3>
        <div className="space-y-3 text-red-700">
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>XSS (Cross-Site Scripting):</strong> Unsanitized user input rendered in HTML</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>CSRF (Cross-Site Request Forgery):</strong> Missing CSRF protection on state-changing operations</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>SQL Injection:</strong> Unsanitized database queries with user input</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Insecure Direct Object References:</strong> Missing authorization checks on resources</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-500 mt-1">⚠️</span>
            <span><strong>Sensitive Data Exposure:</strong> Logging or exposing PII and secrets</span>
          </div>
        </div>
      </div>
    </div>
  );
}