import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export default function EdgeFunctionsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/advanced-full-stack" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Advanced Full-Stack
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Edge Functions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Run serverless code closer to users for lower latency and better performance using Edge Runtime.
          </p>
        </div>

        {/* Edge Runtime Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚡ Edge Runtime vs Node.js Runtime
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">⚡ Edge Runtime</h3>
              <div className="space-y-2">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Pros:</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• Ultra-fast cold starts ({`<`}1ms)</li>
                    <li>• Global distribution</li>
                    <li>• Lower latency</li>
                    <li>• Automatic scaling</li>
                    <li>• Better performance for simple operations</li>
                  </ul>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Cons:</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• Limited Node.js APIs</li>
                    <li>• No file system access</li>
                    <li>• Memory limitations</li>
                    <li>• Execution time limits</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">🖥️ Node.js Runtime</h3>
              <div className="space-y-2">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Pros:</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• Full Node.js API support</li>
                    <li>• File system access</li>
                    <li>• Complex computations</li>
                    <li>• Third-party library compatibility</li>
                    <li>• Longer execution times</li>
                  </ul>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Cons:</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    <li>• Slower cold starts</li>
                    <li>• Regional deployment</li>
                    <li>• Higher latency for distant users</li>
                    <li>• More resource intensive</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edge API Routes */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Edge API Routes
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Basic Edge Function</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/api/edge-hello/route.ts
export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'World';
  
  return new Response(
    JSON.stringify({ 
      message: \`Hello, \${name}!\`,
      timestamp: new Date().toISOString(),
      region: process.env.VERCEL_REGION || 'unknown'
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60'
      }
    }
  );
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Process data (limited to edge-compatible operations)
  const processed = {
    ...body,
    processedAt: Date.now(),
    region: process.env.VERCEL_REGION
  };
  
  return Response.json(processed);
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Geolocation-based Responses</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/api/geo/route.ts
export const runtime = 'edge';

export async function GET(request: Request) {
  // Access geolocation data from headers
  const country = request.headers.get('x-vercel-ip-country') || 'Unknown';
  const region = request.headers.get('x-vercel-ip-country-region') || 'Unknown';
  const city = request.headers.get('x-vercel-ip-city') || 'Unknown';
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip');
  
  // Customize response based on location
  const getLocalizedContent = (country: string) => {
    switch (country) {
      case 'US':
        return { currency: 'USD', language: 'en', timezone: 'America/New_York' };
      case 'GB':
        return { currency: 'GBP', language: 'en', timezone: 'Europe/London' };
      case 'DE':
        return { currency: 'EUR', language: 'de', timezone: 'Europe/Berlin' };
      case 'JP':
        return { currency: 'JPY', language: 'ja', timezone: 'Asia/Tokyo' };
      default:
        return { currency: 'USD', language: 'en', timezone: 'UTC' };
    }
  };
  
  const localization = getLocalizedContent(country);
  
  return Response.json({
    location: { country, region, city },
    ip: ip?.split(',')[0], // First IP if multiple
    localization,
    recommendations: {
      nearestCDN: \`cdn-\${country.toLowerCase()}.example.com\`,
      suggestedLanguage: localization.language,
      localTime: new Date().toLocaleString('en-US', {
        timeZone: localization.timezone
      })
    }
  });
}`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Edge-based Authentication</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/api/auth/verify/route.ts
export const runtime = 'edge';

import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function POST(request: Request) {
  try {
    const { token } = await request.json();
    
    if (!token) {
      return Response.json({ error: 'Token required' }, { status: 400 });
    }
    
    // Verify JWT token (edge-compatible)
    const { payload } = await jwtVerify(token, JWT_SECRET);
    
    // Check token expiration
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return Response.json({ error: 'Token expired' }, { status: 401 });
    }
    
    return Response.json({
      valid: true,
      user: {
        id: payload.sub,
        email: payload.email,
        role: payload.role
      },
      expiresAt: payload.exp
    });
    
  } catch (error) {
    return Response.json(
      { error: 'Invalid token', valid: false }, 
      { status: 401 }
    );
  }
}

// Rate limiting with edge functions
const rateLimitMap = new Map();

export async function GET(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 100;
  
  const userRequests = rateLimitMap.get(ip) || [];
  const recentRequests = userRequests.filter((time: number) => now - time < windowMs);
  
  if (recentRequests.length >= maxRequests) {
    return Response.json(
      { error: 'Rate limit exceeded' },
      { 
        status: 429,
        headers: {
          'X-RateLimit-Limit': maxRequests.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': (now + windowMs).toString()
        }
      }
    );
  }
  
  recentRequests.push(now);
  rateLimitMap.set(ip, recentRequests);
  
  return Response.json({ 
    message: 'Request allowed',
    remaining: maxRequests - recentRequests.length
  });
}`}
          />
        </div>

        {/* Edge Middleware */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🚪 Edge Middleware
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Advanced Middleware</h3>
          <CodeBlock 
            language="typescript"
            code={`// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const response = NextResponse.next();
  
  // A/B Testing
  if (pathname.startsWith('/experiment')) {
    const variant = Math.random() < 0.5 ? 'a' : 'b';
    response.cookies.set('ab-test-variant', variant);
    
    if (variant === 'b') {
      return NextResponse.rewrite(new URL(\`/experiment-b\${search}\`, request.url));
    }
  }
  
  // Geographic redirects
  const country = request.headers.get('x-vercel-ip-country');
  if (pathname === '/') {
    switch (country) {
      case 'CN':
        return NextResponse.redirect(new URL('/cn', request.url));
      case 'DE':
      case 'FR':
      case 'IT':
        return NextResponse.redirect(new URL('/eu', request.url));
    }
  }
  
  // Feature flags
  const userAgent = request.headers.get('user-agent') || '';
  const isMobile = /Mobile|Android|iPhone|iPad/.test(userAgent);
  
  if (pathname.startsWith('/beta') && !isMobile) {
    return NextResponse.redirect(new URL('/coming-soon', request.url));
  }
  
  // Security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Performance headers
  if (pathname.startsWith('/api/')) {
    response.headers.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
  }
  
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};`}
          />

          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 mt-6">Bot Detection Middleware</h3>
          <CodeBlock 
            language="typescript"
            code={`// middleware.ts - Bot Detection
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const BOT_USER_AGENTS = [
  'googlebot', 'bingbot', 'slurp', 'duckduckbot',
  'baiduspider', 'yandexbot', 'facebookexternalhit',
  'twitterbot', 'linkedinbot', 'whatsapp'
];

const SUSPICIOUS_PATTERNS = [
  /curl/i, /wget/i, /python/i, /java/i,
  /scrapy/i, /selenium/i, /phantomjs/i
];

function isBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return BOT_USER_AGENTS.some(bot => ua.includes(bot)) ||
         SUSPICIOUS_PATTERNS.some(pattern => pattern.test(userAgent));
}

function isGoodBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  const goodBots = ['googlebot', 'bingbot', 'facebookexternalhit', 'twitterbot'];
  return goodBots.some(bot => ua.includes(bot));
}

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';
  const pathname = request.nextUrl.pathname;
  
  if (isBot(userAgent)) {
    if (isGoodBot(userAgent)) {
      // Serve optimized content for good bots
      const response = NextResponse.next();
      response.headers.set('X-Bot-Type', 'good');
      
      // Serve static version for SEO bots
      if (pathname.startsWith('/app/')) {
        return NextResponse.rewrite(new URL(\`/static\${pathname}\`, request.url));
      }
      
      return response;
    } else {
      // Block or rate limit suspicious bots
      return new Response('Bot access denied', { 
        status: 403,
        headers: {
          'X-Bot-Type': 'blocked',
          'Retry-After': '3600'
        }
      });
    }
  }
  
  return NextResponse.next();
}`}
          />
        </div>

        {/* Edge Computing Patterns */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🌐 Edge Computing Patterns
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Edge-side Personalization</h3>
          <CodeBlock 
            language="typescript"
            code={`// app/api/personalize/route.ts
export const runtime = 'edge';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get('userId');
  
  // Get user preferences from edge cache or cookies
  const preferences = request.headers.get('cookie')
    ?.split(';')
    .find(c => c.trim().startsWith('prefs='))
    ?.split('=')[1];
  
  let userPrefs = { theme: 'light', language: 'en', region: 'US' };
  
  if (preferences) {
    try {
      userPrefs = JSON.parse(decodeURIComponent(preferences));
    } catch (e) {
      // Use defaults
    }
  }
  
  // Personalize content based on location and preferences
  const country = request.headers.get('x-vercel-ip-country') || 'US';
  
  const personalizedContent = {
    hero: {
      title: userPrefs.language === 'es' 
        ? 'Bienvenido a nuestra plataforma'
        : 'Welcome to our platform',
      theme: userPrefs.theme,
      localOffers: getLocalOffers(country),
      currency: getCurrencyByCountry(country)
    },
    recommendations: await getEdgeRecommendations(userId, country),
    features: getFeaturesByRegion(country)
  };
  
  return Response.json(personalizedContent, {
    headers: {
      'Cache-Control': 'private, max-age=300',
      'Vary': 'Cookie, X-Vercel-IP-Country'
    }
  });
}

function getLocalOffers(country: string) {
  const offers = {
    'US': [{ title: 'Free shipping on orders over $50', code: 'FREESHIP50' }],
    'DE': [{ title: 'Kostenloser Versand ab 45€', code: 'FREESHIP45' }],
    'JP': [{ title: '送料無料（5000円以上）', code: 'FREESHIP5000' }]
  };
  return offers[country] || offers['US'];
}

function getCurrencyByCountry(country: string) {
  const currencies = {
    'US': 'USD', 'CA': 'CAD', 'GB': 'GBP',
    'DE': 'EUR', 'FR': 'EUR', 'IT': 'EUR',
    'JP': 'JPY', 'AU': 'AUD'
  };
  return currencies[country] || 'USD';
}

async function getEdgeRecommendations(userId: string | null, country: string) {
  // Simplified recommendation logic for edge
  if (!userId) {
    return getPopularByRegion(country);
  }
  
  // In a real app, you might fetch from a fast edge database
  return [
    { id: 1, title: 'Recommended for you', type: 'personalized' },
    { id: 2, title: 'Trending in your area', type: 'regional' }
  ];
}

function getPopularByRegion(country: string) {
  return [
    { id: 1, title: \`Popular in \${country}\`, type: 'regional' },
    { id: 2, title: 'Global trending', type: 'global' }
  ];
}

function getFeaturesByRegion(country: string) {
  // Enable/disable features based on region
  const features = {
    'US': ['express-checkout', 'crypto-payment', 'same-day-delivery'],
    'EU': ['gdpr-compliance', 'euro-payment', 'carbon-neutral-shipping'],
    'default': ['standard-checkout', 'card-payment']
  };
  
  return features[country] || features['default'];
}`}
          />
        </div>

        {/* Performance & Limitations */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            ⚠️ Edge Functions: Limitations & Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Limitations</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Runtime:</strong> Limited to Web APIs, no Node.js APIs</li>
                <li>• <strong>Memory:</strong> 128MB limit (Vercel)</li>
                <li>• <strong>Execution time:</strong> 30 seconds max</li>
                <li>• <strong>No file system:</strong> Cannot read/write files</li>
                <li>• <strong>Limited libraries:</strong> Many npm packages won't work</li>
                <li>• <strong>Cold start:</strong> Still exists, though minimal</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Best Use Cases</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• <strong>Authentication:</strong> JWT verification, session checks</li>
                <li>• <strong>Routing:</strong> A/B testing, feature flags</li>
                <li>• <strong>Personalization:</strong> Location-based content</li>
                <li>• <strong>Security:</strong> Rate limiting, bot detection</li>
                <li>• <strong>Caching:</strong> Smart cache invalidation</li>
                <li>• <strong>Redirects:</strong> Dynamic URL rewriting</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Performance Tips</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Keep functions small and focused</li>
                <li>• Minimize dependencies and imports</li>
                <li>• Use Web APIs instead of Node.js APIs</li>
                <li>• Cache responses when possible</li>
                <li>• Avoid complex computations</li>
                <li>• Use streaming for large responses</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Migration Strategy</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Start with simple, stateless functions</li>
                <li>• Gradually move appropriate logic to edge</li>
                <li>• Keep complex operations on serverless</li>
                <li>• Monitor performance improvements</li>
                <li>• Test thoroughly across regions</li>
                <li>• Have fallback strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}