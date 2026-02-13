'use client';

import { useState } from 'react';
import CodeBlock from '@/components/ui/CodeBlock';

interface SecurityCheck {
  name: string;
  status: 'pass' | 'fail' | 'warning';
  description: string;
  recommendation?: string;
}

const securityHeadersExample = `// Security Headers Configuration
import { NextRequest, NextResponse } from 'next/server';

// Security headers middleware
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  // Content Security Policy
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https: blob:",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self' https://api.example.com wss://ws.example.com",
    "media-src 'self' https://media.example.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "block-all-mixed-content",
    "upgrade-insecure-requests"
  ].join('; ');
  
  // Set comprehensive security headers
  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Permissions-Policy', [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'payment=()',
    'usb=()'
  ].join(', '));
  
  // HSTS (HTTP Strict Transport Security)
  if (request.nextUrl.protocol === 'https:') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains; preload'
    );
  }
  
  // Remove server information
  response.headers.delete('Server');
  response.headers.delete('X-Powered-By');
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};`;

const rateLimitingExample = `// Advanced Rate Limiting Implementation
import { NextRequest, NextResponse } from 'next/server';
import { Redis } from 'ioredis';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  keyGenerator: (req: NextRequest) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

class RateLimiter {
  private redis: Redis;
  private config: RateLimitConfig;
  
  constructor(config: RateLimitConfig) {
    this.redis = new Redis(process.env.REDIS_URL!);
    this.config = config;
  }
  
  async isRateLimited(request: NextRequest): Promise<{
    limited: boolean;
    remaining: number;
    resetTime: number;
    totalHits: number;
  }> {
    const key = this.config.keyGenerator(request);
    const window = Math.floor(Date.now() / this.config.windowMs);
    const redisKey = \`rate_limit:\${key}:\${window}\`;
    
    const pipeline = this.redis.pipeline();
    pipeline.incr(redisKey);
    pipeline.expire(redisKey, Math.ceil(this.config.windowMs / 1000));
    
    const results = await pipeline.exec();
    const totalHits = results?.[0]?.[1] as number || 0;
    
    const remaining = Math.max(0, this.config.maxRequests - totalHits);
    const resetTime = (window + 1) * this.config.windowMs;
    const limited = totalHits > this.config.maxRequests;
    
    return {
      limited,
      remaining,
      resetTime,
      totalHits
    };
  }
}

// Different rate limiting strategies
const rateLimiters = {
  // General API rate limiting
  api: new RateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    keyGenerator: (req) => {
      const forwarded = req.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : req.ip || 'unknown';
      return \`api:\${ip}\`;
    }
  }),
  
  // Authentication endpoints (stricter)
  auth: new RateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5,
    keyGenerator: (req) => {
      const forwarded = req.headers.get('x-forwarded-for');
      const ip = forwarded ? forwarded.split(',')[0] : req.ip || 'unknown';
      return \`auth:\${ip}\`;
    }
  }),
  
  // User-specific rate limiting
  user: new RateLimiter({
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 60,
    keyGenerator: (req) => {
      const userId = req.headers.get('x-user-id') || 'anonymous';
      return \`user:\${userId}\`;
    }
  })
};

// Middleware implementation
export async function rateLimitMiddleware(
  request: NextRequest,
  limiterType: keyof typeof rateLimiters = 'api'
) {
  const limiter = rateLimiters[limiterType];
  const result = await limiter.isRateLimited(request);
  
  if (result.limited) {
    return NextResponse.json(
      {
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please try again later.',
        retryAfter: Math.ceil((result.resetTime - Date.now()) / 1000)
      },
      {
        status: 429,
        headers: {
          'X-RateLimit-Limit': rateLimiters[limiterType].config.maxRequests.toString(),
          'X-RateLimit-Remaining': result.remaining.toString(),
          'X-RateLimit-Reset': result.resetTime.toString(),
          'Retry-After': Math.ceil((result.resetTime - Date.now()) / 1000).toString()
        }
      }
    );
  }
  
  // Add rate limit headers to successful responses
  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', rateLimiters[limiterType].config.maxRequests.toString());
  response.headers.set('X-RateLimit-Remaining', result.remaining.toString());
  response.headers.set('X-RateLimit-Reset', result.resetTime.toString());
  
  return response;
}`;

const inputValidationExample = `// Comprehensive Input Validation and Sanitization
import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';
import { NextRequest, NextResponse } from 'next/server';

// Schema definitions for different endpoints
const schemas = {
  createUser: z.object({
    email: z.string().email().max(255),
    password: z.string().min(8).max(128).regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
    name: z.string().min(1).max(100).regex(
      /^[a-zA-Z\\s'-]+$/,
      'Name can only contain letters, spaces, hyphens, and apostrophes'
    ),
    age: z.number().int().min(13).max(120),
    bio: z.string().max(500).optional()
  }),
  
  updateProfile: z.object({
    name: z.string().min(1).max(100).optional(),
    bio: z.string().max(500).optional(),
    website: z.string().url().optional(),
    location: z.string().max(100).optional()
  }),
  
  createPost: z.object({
    title: z.string().min(1).max(200),
    content: z.string().min(1).max(10000),
    tags: z.array(z.string().max(50)).max(10),
    isPublic: z.boolean().default(true)
  })
};

class InputValidator {
  // Sanitize HTML content
  static sanitizeHtml(input: string): string {
    return DOMPurify.sanitize(input, {
      ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'ol', 'ul', 'li', 'a'],
      ALLOWED_ATTR: ['href', 'target'],
      ALLOW_DATA_ATTR: false
    });
  }
  
  // Sanitize and validate file uploads
  static validateFile(file: File): {
    valid: boolean;
    error?: string;
    sanitizedName?: string;
  } {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'text/plain'
    ];
    
    if (file.size > maxSize) {
      return { valid: false, error: 'File size exceeds 5MB limit' };
    }
    
    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'File type not allowed' };
    }
    
    // Sanitize filename
    const sanitizedName = file.name
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .replace(/_{2,}/g, '_')
      .substring(0, 255);
    
    return { valid: true, sanitizedName };
  }
  
  // SQL injection prevention
  static sanitizeSqlInput(input: string): string {
    return input
      .replace(/[';\\x00\\x1a]/g, '') // Remove dangerous characters
      .trim();
  }
  
  // XSS prevention for user-generated content
  static sanitizeUserContent(input: string): string {
    return input
      .replace(/<script[^>]*>.*?<\/script>/gi, '') // Remove script tags
      .replace(/javascript:/gi, '') // Remove javascript: URLs
      .replace(/on\\w+\\s*=/gi, '') // Remove event handlers
      .trim();
  }
}

// Validation middleware
export function createValidationMiddleware<T>(
  schema: z.ZodSchema<T>
) {
  return async (request: NextRequest) => {
    try {
      const body = await request.json();
      
      // Validate input
      const validatedData = schema.parse(body);
      
      // Sanitize string fields
      const sanitizedData = Object.fromEntries(
        Object.entries(validatedData as Record<string, any>).map(([key, value]) => {
          if (typeof value === 'string') {
            // Apply appropriate sanitization based on field type
            if (key.includes('html') || key.includes('content')) {
              return [key, InputValidator.sanitizeHtml(value)];
            } else {
              return [key, InputValidator.sanitizeUserContent(value)];
            }
          }
          return [key, value];
        })
      );
      
      // Attach sanitized data to request
      (request as any).validatedData = sanitizedData;
      
      return NextResponse.next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          {
            error: 'Validation failed',
            details: error.errors.map(err => ({
              field: err.path.join('.'),
              message: err.message
            }))
          },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }
  };
}

// Usage in API routes
export async function POST(request: NextRequest) {
  // Apply validation middleware
  const validationResult = await createValidationMiddleware(schemas.createUser)(request);
  
  if (validationResult.status !== 200) {
    return validationResult;
  }
  
  const validatedData = (request as any).validatedData;
  
  // Process the validated and sanitized data
  try {
    const user = await createUserInDatabase(validatedData);
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}`;

const csrfProtectionExample = `// CSRF Protection Implementation
import { NextRequest, NextResponse } from 'next/server';
import { randomBytes, createHmac } from 'crypto';

class CSRFProtection {
  private static readonly SECRET_KEY = process.env.CSRF_SECRET || 'fallback-secret-key';
  private static readonly TOKEN_LENGTH = 32;
  private static readonly HEADER_NAME = 'X-CSRF-Token';
  private static readonly COOKIE_NAME = 'csrf-token';
  
  // Generate CSRF token
  static generateToken(): string {
    const randomToken = randomBytes(this.TOKEN_LENGTH).toString('hex');
    const timestamp = Date.now().toString();
    const payload = \`\${randomToken}:\${timestamp}\`;
    
    const signature = createHmac('sha256', this.SECRET_KEY)
      .update(payload)
      .digest('hex');
    
    return \`\${payload}:\${signature}\`;
  }
  
  // Validate CSRF token
  static validateToken(token: string): boolean {
    try {
      const parts = token.split(':');
      if (parts.length !== 3) return false;
      
      const [randomToken, timestamp, signature] = parts;
      const payload = \`\${randomToken}:\${timestamp}\`;
      
      // Verify signature
      const expectedSignature = createHmac('sha256', this.SECRET_KEY)
        .update(payload)
        .digest('hex');
      
      if (signature !== expectedSignature) return false;
      
      // Check if token is not too old (1 hour)
      const tokenAge = Date.now() - parseInt(timestamp);
      const maxAge = 60 * 60 * 1000; // 1 hour
      
      return tokenAge <= maxAge;
    } catch {
      return false;
    }
  }
  
  // Middleware for CSRF protection
  static middleware(request: NextRequest): NextResponse | null {
    const method = request.method;
    
    // Only protect state-changing methods
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      return null;
    }
    
    // Skip CSRF for API routes with API keys
    const apiKey = request.headers.get('X-API-Key');
    if (apiKey && this.validateApiKey(apiKey)) {
      return null;
    }
    
    // Get token from header or body
    const headerToken = request.headers.get(this.HEADER_NAME);
    const cookieToken = request.cookies.get(this.COOKIE_NAME)?.value;
    
    if (!headerToken || !cookieToken) {
      return NextResponse.json(
        { error: 'CSRF token missing' },
        { status: 403 }
      );
    }
    
    if (headerToken !== cookieToken) {
      return NextResponse.json(
        { error: 'CSRF token mismatch' },
        { status: 403 }
      );
    }
    
    if (!this.validateToken(headerToken)) {
      return NextResponse.json(
        { error: 'Invalid CSRF token' },
        { status: 403 }
      );
    }
    
    return null; // Token is valid, continue
  }
  
  private static validateApiKey(apiKey: string): boolean {
    // Implement API key validation logic
    return apiKey === process.env.API_SECRET_KEY;
  }
  
  // Generate token for forms
  static async generateTokenForResponse(): Promise<NextResponse> {
    const token = this.generateToken();
    const response = NextResponse.json({ csrfToken: token });
    
    response.cookies.set(this.COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 // 1 hour
    });
    
    return response;
  }
}

// Usage in middleware
export function middleware(request: NextRequest) {
  // Apply CSRF protection
  const csrfResult = CSRFProtection.middleware(request);
  if (csrfResult) {
    return csrfResult;
  }
  
  return NextResponse.next();
}

// API route to get CSRF token
export async function GET() {
  return CSRFProtection.generateTokenForResponse();
}`;

export default function SecurityHardeningPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [securityChecks, setSecurityChecks] = useState<SecurityCheck[]>([
    {
      name: 'HTTPS Enforcement',
      status: 'pass',
      description: 'All traffic is redirected to HTTPS'
    },
    {
      name: 'Security Headers',
      status: 'pass',
      description: 'Comprehensive security headers are configured'
    },
    {
      name: 'Content Security Policy',
      status: 'warning',
      description: 'CSP is configured but allows unsafe-inline',
      recommendation: 'Remove unsafe-inline and use nonces or hashes'
    },
    {
      name: 'Rate Limiting',
      status: 'pass',
      description: 'Rate limiting is implemented for all API endpoints'
    },
    {
      name: 'Input Validation',
      status: 'pass',
      description: 'All inputs are validated and sanitized'
    },
    {
      name: 'CSRF Protection',
      status: 'pass',
      description: 'CSRF tokens are required for state-changing operations'
    },
    {
      name: 'SQL Injection Prevention',
      status: 'pass',
      description: 'Parameterized queries are used throughout'
    },
    {
      name: 'XSS Prevention',
      status: 'pass',
      description: 'User content is properly sanitized'
    }
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'headers', label: 'Security Headers' },
    { id: 'rate-limiting', label: 'Rate Limiting' },
    { id: 'input-validation', label: 'Input Validation' },
    { id: 'csrf', label: 'CSRF Protection' },
    { id: 'assessment', label: 'Security Assessment' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'fail': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass': return '✅';
      case 'fail': return '❌';
      case 'warning': return '⚠️';
      default: return '❓';
    }
  };

  const runSecurityScan = () => {
    // Simulate running a security scan
    setSecurityChecks(prev => prev.map(check => ({
      ...check,
      status: Math.random() > 0.1 ? 'pass' : (Math.random() > 0.5 ? 'warning' : 'fail')
    })));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Security Hardening
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Comprehensive security measures including CSP policies, CSRF protection, rate limiting, and input validation.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                selectedTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Security Framework
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Headers</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Security headers and CSP policies</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🚦</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Rate Limiting</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Intelligent request throttling</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔍</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Validation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Input sanitization and validation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔐</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">CSRF</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Cross-site request forgery protection</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Benefits</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Protection against common attacks</li>
                <li>• Compliance with security standards</li>
                <li>• Reduced attack surface</li>
                <li>• Enhanced user trust</li>
                <li>• Regulatory compliance</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Attack Vectors</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• XSS (Cross-Site Scripting)</li>
                <li>• CSRF (Cross-Site Request Forgery)</li>
                <li>• SQL Injection</li>
                <li>• DDoS attacks</li>
                <li>• Clickjacking</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Best Practices</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Defense in depth</li>
                <li>• Principle of least privilege</li>
                <li>• Regular security audits</li>
                <li>• Continuous monitoring</li>
                <li>• Security by design</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'headers' && (
        <div className="space-y-6">
          <CodeBlock
            code={securityHeadersExample}
            language="typescript"
            title="Security Headers Configuration"
          />
          
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Security Headers Explained
            </h3>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200">
              <li>• <strong>CSP:</strong> Prevents XSS attacks by controlling resource loading</li>
              <li>• <strong>X-Frame-Options:</strong> Prevents clickjacking attacks</li>
              <li>• <strong>X-Content-Type-Options:</strong> Prevents MIME type sniffing</li>
              <li>• <strong>HSTS:</strong> Enforces HTTPS connections</li>
              <li>• <strong>Permissions-Policy:</strong> Controls browser feature access</li>
            </ul>
          </div>
        </div>
      )}

      {selectedTab === 'rate-limiting' && (
        <div className="space-y-6">
          <CodeBlock
            code={rateLimitingExample}
            language="typescript"
            title="Advanced Rate Limiting Implementation"
          />
        </div>
      )}

      {selectedTab === 'input-validation' && (
        <div className="space-y-6">
          <CodeBlock
            code={inputValidationExample}
            language="typescript"
            title="Comprehensive Input Validation"
          />
        </div>
      )}

      {selectedTab === 'csrf' && (
        <div className="space-y-6">
          <CodeBlock
            code={csrfProtectionExample}
            language="typescript"
            title="CSRF Protection Implementation"
          />
        </div>
      )}

      {selectedTab === 'assessment' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Security Assessment
              </h3>
              <button
                onClick={runSecurityScan}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Run Security Scan
              </button>
            </div>
            
            <div className="space-y-4">
              {securityChecks.map((check, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{getStatusIcon(check.status)}</span>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {check.name}
                      </h4>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(check.status)}`}>
                      {check.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    {check.description}
                  </p>
                  {check.recommendation && (
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded p-3">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <strong>Recommendation:</strong> {check.recommendation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {securityChecks.filter(c => c.status === 'pass').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Passed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    {securityChecks.filter(c => c.status === 'warning').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Warnings</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {securityChecks.filter(c => c.status === 'fail').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Failed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}