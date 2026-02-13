import Link from "next/link";
import CodeBlock from "@/components/ui/CodeBlock";

export const metadata = {
  title: 'API Routes | Next.js Learning',
  description: 'Learn how to create backend endpoints within your Next.js project for full-stack development.',
};

export default function APIRoutesPage() {
  const basicRouteCode = `// app/api/hello/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello from API!' });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}`;

  const dynamicRouteCode = `// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const userId = params.id;
  
  // Fetch user from database
  const user = await getUserById(userId);
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(user);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const userId = params.id;
  const updates = await request.json();
  
  const updatedUser = await updateUser(userId, updates);
  
  return NextResponse.json(updatedUser);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const userId = params.id;
  
  await deleteUser(userId);
  
  return NextResponse.json(
    { message: 'User deleted successfully' },
    { status: 200 }
  );
}`;

  const middlewareCode = `// app/api/protected/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  // Check authentication
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    );
  }
  
  try {
    const user = await verifyAuth(token);
    
    // Protected logic here
    const data = await getProtectedData(user.id);
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid token' },
      { status: 403 }
    );
  }
}`;

  const errorHandlingCode = `// app/api/posts/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const CreatePostSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  tags: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const validatedData = CreatePostSchema.parse(body);
    
    // Create post
    const post = await createPost(validatedData);
    
    return NextResponse.json(post, { status: 201 });
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Validation failed',
          details: error.errors 
        },
        { status: 400 }
      );
    }
    
    console.error('Post creation failed:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}`;

  const streamingCode = `// app/api/stream/route.ts
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    start(controller) {
      // Send initial data
      controller.enqueue(
        encoder.encode('data: {"message": "Connection established"}\n\n')
      );
      
      // Send periodic updates
      const interval = setInterval(() => {
        const data = {
          timestamp: new Date().toISOString(),
          data: Math.random()
        };
        
        controller.enqueue(
          encoder.encode(data: {JSON.stringify(data)}\n\n)
        );
      }, 1000);
      
      // Cleanup after 30 seconds
      setTimeout(() => {
        clearInterval(interval);
        controller.enqueue(encoder.encode('data: {"message": "Stream ended"}\n\n'));
        controller.close();
      }, 30000);
    },
  });
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}`;

  const fileUploadCode = `// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }
    
    // Validate file type and size
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type' },
        { status: 400 }
      );
    }
    
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large' },
        { status: 400 }
      );
    }
    
    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const filename = {Date.now()}-{file.name};
    const filepath = path.join(process.cwd(), 'public/uploads', filename);
    
    await writeFile(filepath, buffer);
    
    return NextResponse.json({
      message: 'File uploaded successfully',
      filename,
      url: /uploads/{filename},
    });
    
  } catch (error) {
    console.error('Upload failed:', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}`;

  const corsCode = `// app/api/public/route.ts
import { NextRequest, NextResponse } from 'next/server';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

export async function GET() {
  const data = { message: 'Public API endpoint' };
  
  return NextResponse.json(data, {
    headers: corsHeaders,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Process data
  const result = await processPublicData(body);
  
  return NextResponse.json(result, {
    headers: corsHeaders,
  });
}`;

  const edgeRuntimeCode = `// app/api/edge/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Use Edge Runtime for faster cold starts
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  
  // Edge runtime limitations:
  // - No Node.js APIs
  // - Limited to Web APIs
  // - Smaller bundle size
  
  const response = await fetch(https://api.example.com/search?q={query});
  const data = await response.json();
  
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, max-age=60',
    },
  });
}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/intermediate" 
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4 inline-block"
          >
            ← Back to Intermediate
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            API Routes
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Create backend endpoints within your Next.js project for full-stack development.
          </p>
        </div>

        {/* Key Concepts */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
            Key Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🛣️ Route Handlers
              </h3>
              <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <li>• File-based routing in app/api/</li>
                <li>• HTTP method exports (GET, POST, etc.)</li>
                <li>• Dynamic route parameters</li>
                <li>• Request and Response objects</li>
                <li>• Middleware integration</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🔧 Features
              </h3>
              <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                <li>• JSON and FormData handling</li>
                <li>• File uploads and downloads</li>
                <li>• Streaming responses</li>
                <li>• CORS configuration</li>
                <li>• Edge Runtime support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Basic API Route */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Basic API Route
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Create your first API endpoint with GET and POST methods.
          </p>
          
          <CodeBlock 
            code={basicRouteCode}
            title="Basic Route Handler"
            language="tsx"
          />
          
          <div className="mt-4 bg-gray-50 dark:bg-gray-800 p-4 rounded">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Usage:
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded text-xs font-medium">GET</span>
                <code className="text-gray-600 dark:text-gray-400">/api/hello</code>
              </div>
              <div className="flex items-center space-x-2">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium">POST</span>
                <code className="text-gray-600 dark:text-gray-400">/api/hello</code>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Routes */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Dynamic API Routes
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Handle variable parameters in your API endpoints for CRUD operations.
          </p>
          
          <CodeBlock 
            code={dynamicRouteCode}
            title="Dynamic Route with CRUD Operations"
            language="tsx"
          />
        </section>

        {/* Authentication & Middleware */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Authentication & Middleware
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Protect your API routes with authentication and custom middleware.
          </p>
          
          <CodeBlock 
            code={middlewareCode}
            title="Protected API Route"
            language="tsx"
          />
        </section>

        {/* Error Handling */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Error Handling & Validation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Implement robust error handling and input validation for reliable APIs.
          </p>
          
          <CodeBlock 
            code={errorHandlingCode}
            title="Error Handling with Zod Validation"
            language="tsx"
          />
        </section>

        {/* Streaming */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Streaming Responses
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Create real-time APIs with Server-Sent Events (SSE) for live data updates.
          </p>
          
          <CodeBlock 
            code={streamingCode}
            title="Server-Sent Events API"
            language="tsx"
          />
        </section>

        {/* File Upload */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            File Upload Handling
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Handle file uploads with validation and security considerations.
          </p>
          
          <CodeBlock 
            code={fileUploadCode}
            title="File Upload API"
            language="tsx"
          />
        </section>

        {/* CORS */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            CORS Configuration
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Configure Cross-Origin Resource Sharing for public APIs.
          </p>
          
          <CodeBlock 
            code={corsCode}
            title="CORS-Enabled API Route"
            language="tsx"
          />
        </section>

        {/* Edge Runtime */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Edge Runtime
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Use Edge Runtime for faster cold starts and global distribution.
          </p>
          
          <CodeBlock 
            code={edgeRuntimeCode}
            title="Edge Runtime API Route"
            language="tsx"
          />
        </section>

        {/* Best Practices */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            🎯 Best Practices
          </h2>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-3">
                  Security
                </h3>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Always validate and sanitize input data</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Implement proper authentication and authorization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Use HTTPS in production</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Implement rate limiting</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-green-800 dark:text-green-200 mb-3">
                  Performance
                </h3>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Use appropriate caching strategies</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Consider Edge Runtime for simple operations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Optimize database queries</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✅</span>
                    <span>Use streaming for large responses</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Common Patterns */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            🔄 Common API Patterns
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">RESTful APIs</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• GET /api/posts - List posts</li>
                <li>• GET /api/posts/[id] - Get post</li>
                <li>• POST /api/posts - Create post</li>
                <li>• PUT /api/posts/[id] - Update post</li>
                <li>• DELETE /api/posts/[id] - Delete post</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">GraphQL</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Single endpoint: /api/graphql</li>
                <li>• Query and mutation support</li>
                <li>• Schema-based validation</li>
                <li>• Introspection capabilities</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">WebSockets</h3>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Real-time communication</li>
                <li>• Bidirectional data flow</li>
                <li>• Custom WebSocket server</li>
                <li>• Socket.io integration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}